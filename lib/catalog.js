import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  EXCLUDED_STREAM_URL_RE,
  parseM3U,
  extractIptvCatLinks,
  mergeChannels,
  buildBlocklistSet,
  is247Channel,
  isExcludedAdultChannel,
  isExpandedPrincipalChannel,
  matchDirectvRule,
  matchLineup66Slot,
  normalizeGroupTitle
} from './m3u.js';
import { SUPPLEMENTAL_AR_ENTRIES } from './curated-ar.js';
import {
  DEFAULT_CHROME_UA,
  GLOBAL_CONCURRENCY,
  isSafePublicUrl,
  checkSource,
  sortChannelSources,
  runWithConcurrency
} from './health.js';
import { fetchPlutoArChannels } from './pluto.js';

export const BLOCKLIST_URL = 'https://iptv-org.github.io/api/blocklist.json';
export const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
const IPTVCAT_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IPTVCAT_CACHE_PATH = path.join(ROOT_DIR, '.iptvcat-cache.json');
export const PLUTO_EPG_CACHE_PATH = path.join(ROOT_DIR, '.pluto-epg-cache.json');

async function savePlutoEpgCache(timelinesByTvgId) {
  try {
    const tmp = `${PLUTO_EPG_CACHE_PATH}.tmp`;
    await fs.writeFile(
      tmp,
      JSON.stringify({ updatedAt: new Date().toISOString(), channels: timelinesByTvgId }),
      'utf8'
    );
    await fs.rename(tmp, PLUTO_EPG_CACHE_PATH);
  } catch {
    // non-fatal
  }
}

export async function loadPlutoEpgCache() {
  try {
    const raw = await fs.readFile(PLUTO_EPG_CACHE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : { channels: {} };
  } catch {
    return { channels: {} };
  }
}

async function loadIptvCatCache() {
  try {
    const raw = await fs.readFile(IPTVCAT_CACHE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function saveIptvCatCache(cache) {
  try {
    const tmp = `${IPTVCAT_CACHE_PATH}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(cache), 'utf8');
    await fs.rename(tmp, IPTVCAT_CACHE_PATH);
  } catch {
    // non-fatal cache error
  }
}

export function makeSourceId(src, index = 0) {
  if (src.id && typeof src.id === 'string') return src.id;
  const base = (src.name || src.url || `source-${index}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const hash = crypto.createHash('sha1').update(String(src.url || index)).digest('hex').slice(0, 6);
  return `${base || 'source'}-${hash}`;
}

export async function loadSources(sourcesPath) {
  const raw = await fs.readFile(sourcesPath, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];
  return parsed.map((s, idx) => ({
    id: makeSourceId(s, idx),
    name: String(s.name || `Lista ${idx + 1}`),
    url: String(s.url || '').trim(),
    enabled: s.enabled !== false
  }));
}

export async function saveSources(sourcesPath, sources) {
  const clean = sources.map((s, idx) => ({
    id: makeSourceId(s, idx),
    name: s.name,
    url: s.url,
    enabled: s.enabled !== false
  }));
  const tmp = `${sourcesPath}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(clean, null, 2) + '\n', 'utf8');
  await fs.rename(tmp, sourcesPath);
  return clean;
}

export async function fetchBlocklist() {
  try {
    const res = await fetch(BLOCKLIST_URL, {
      headers: { 'User-Agent': DEFAULT_CHROME_UA },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) {
      console.warn(`[blocklist] HTTP ${res.status}, omitiendo`);
      return new Set();
    }
    const json = await res.json();
    const set = buildBlocklistSet(json);
    console.log(`[blocklist] Cargados ${set.size} tvg-id excluidos (DMCA/blocklist)`);
    return set;
  } catch (err) {
    console.warn(`[blocklist] Error al obtener blocklist: ${err.message}`);
    return new Set();
  }
}

export async function fetchEntriesFromSource(source) {
  if (!source.enabled) return [];
  if (!isSafePublicUrl(source.url)) {
    console.warn(`[ingest] URL inválida o insegura omitida: ${source.url}`);
    return [];
  }

  try {
    const isPlutoApi = /boot\.pluto\.tv\/v4\/start|api\.pluto\.tv\/v2\/channels\.json/i.test(source.url);
    if (isPlutoApi) {
      const { entries, plutoEpg } = await fetchPlutoArChannels(source);
      await savePlutoEpgCache(plutoEpg);
      console.log(`[ingest] "${source.name}" (Pluto v4): ${entries.length} canales 24/7 y cine`);
      return entries;
    }

    const reqHeaders = { 'User-Agent': DEFAULT_CHROME_UA };
    const targetUrl = source.url;

    const isDirectIptvCatList = /^https?:\/\/list\.iptvcat\.net\/my_list\//i.test(targetUrl);
    let res = await fetch(targetUrl, {
      headers: reqHeaders,
      signal: AbortSignal.timeout(12000)
    });
    if (isDirectIptvCatList && res.status === 429) {
      await res.body?.cancel().catch(() => {});
      await new Promise((r) => setTimeout(r, 3200));
      res = await fetch(targetUrl, {
        headers: reqHeaders,
        signal: AbortSignal.timeout(12000)
      });
    }
    if (!res.ok) {
      if (isDirectIptvCatList) {
        const cache = await loadIptvCatCache();
        const cachedItem = cache[targetUrl];
        if (cachedItem && cachedItem.text) {
          return parseM3U(cachedItem.text, source);
        }
      }
      console.warn(`[ingest] Fuente "${source.name}" respondió HTTP ${res.status}`);
      return [];
    }

    const text = await res.text();
    const isIptvCatHtml =
      text.includes('list.iptvcat.net/my_list/') ||
      (!text.trimStart().startsWith('#EXTM3U') && /<html/i.test(text));

    if (isIptvCatHtml) {
      const links = extractIptvCatLinks(text);
      if (links.length === 0) {
        console.warn(`[ingest] Fuente "${source.name}" (HTML) sin enlaces .m3u8`);
        return [];
      }
      const isArSource = /argentina|tyc|telefe/i.test(source.url) || /argentina/i.test(source.name);
      const cache = await loadIptvCatCache();
      const now = Date.now();
      let cacheUpdated = false;
      const allParsed = [];
      let fetchedCount = 0;
      let rateLimitedCount = 0;

      // Adaptive sequential fetch + incremental 24h cache:
      // Respects list.iptvcat.net's burst token bucket (~20 reqs) and ~1 req / 2.6s refill.
      let adaptiveGapMs = 250;
      let sinceSave = 0;
      const MAX_UNCACHED_PER_SOURCE = 12;
      let uncachedAttempts = 0;
      for (let idx = 0; idx < links.length; idx++) {
        const link = links[idx];
        const cachedItem = cache[link];
        let m3uText = '';

        if (cachedItem && cachedItem.text && now - (cachedItem.ts || 0) < IPTVCAT_CACHE_TTL_MS) {
          m3uText = cachedItem.text;
        } else {
          if (uncachedAttempts >= MAX_UNCACHED_PER_SOURCE) continue;
          uncachedAttempts++;
          for (let attempt = 1; attempt <= 2; attempt++) {
            try {
              const waitMs = attempt === 1 ? adaptiveGapMs : 2500;
              await new Promise((r) => setTimeout(r, waitMs));
              const subRes = await fetch(link, {
                headers: { 'User-Agent': DEFAULT_CHROME_UA },
                signal: AbortSignal.timeout(5500)
              });
              if (subRes.status === 429) {
                rateLimitedCount++;
                adaptiveGapMs = Math.min(2800, adaptiveGapMs + 500);
                continue;
              }
              if (!subRes.ok) break;
              const body = await subRes.text();
              if (body && body.includes('#EXTINF')) {
                m3uText = body;
                cache[link] = { ts: Date.now(), text: body };
                cacheUpdated = true;
                fetchedCount++;
                sinceSave++;
                if (sinceSave >= 6) {
                  sinceSave = 0;
                  await saveIptvCatCache(cache);
                }
              }
              break;
            } catch {
              if (attempt === 2) break;
            }
          }
          if ((idx + 1) % 20 === 0) {
            console.log(`[ingest] "${source.name}": progreso ${idx + 1}/${links.length} (obtenidos: ${fetchedCount}, 429: ${rateLimitedCount})`);
          }
        }

        if (m3uText) {
          const parsed = parseM3U(m3uText, source);
          if (isArSource) {
            for (const item of parsed) {
              if (!item.tvgCountry) item.tvgCountry = 'AR';
            }
          }
          allParsed.push(...parsed);
        }
      }

      if (cacheUpdated) {
        await saveIptvCatCache(cache);
      }

      console.log(
        `[ingest] "${source.name}" (iptvcat): ${allParsed.length}/${links.length} streams extraídos (nuevos: ${fetchedCount}, 429 reintentos: ${rateLimitedCount})`
      );
      return allParsed;
    }

    const entries = parseM3U(text, source);
    console.log(`[ingest] "${source.name}": ${entries.length} streams parseados`);
    return entries;
  } catch (err) {
    console.warn(`[ingest] Falló fuente "${source.name}" (${source.url}): ${err.message}`);
    return [];
  }
}

export async function ingestAllSources(sources) {
  const [blocklistIds, ...perSourceEntries] = await Promise.all([
    fetchBlocklist(),
    ...sources.map((src) => fetchEntriesFromSource(src))
  ]);

  const allEntries = [...SUPPLEMENTAL_AR_ENTRIES, ...perSourceEntries.flat()];
  const channels = mergeChannels(allEntries, blocklistIds);
  console.log(`[ingest] Total fusionado: ${channels.length} canales únicos`);
  return channels;
}

export function isPriorityChannel(ch) {
  return (
    Boolean(ch.lineupRank || matchLineup66Slot(ch)) ||
    ch.isPrincipal ||
    ch.isDirectv ||
    ch.is247 ||
    is247Channel(ch) ||
    (ch.tvgId && ch.tvgId.endsWith('.ar')) ||
    ch.sources.some((s) => /coninfo|ar\.|argentina|dps\.live|vodgc|cdnbarinas|argosworkspace|streamlock|nuvia-stream|pluto-stream|rt-esp|rtvelivestream|france24|arcast|cdnvid|sersat/i.test(s.url))
  );
}

export function isExtendedLiveTier(ch) {
  if (isPriorityChannel(ch)) return false;
  if (/\.(es|mx|uy|cl|co|pe|py|bo|ec|ve|us|uk|it|fr|int)$/i.test(ch.tvgId || '')) {
    return true;
  }
  return /^(Aire y Locales|Noticias y Actualidad|Deportes|Cine y Series|Cine y Series Premium|Infantiles y Juveniles|Documentales y Cultura|Estilo de Vida y Variedades|Música|Internacionales|Religiosos|Noticias|Cine y Series|Entretenimiento|Infantil|Documentales|Estilo de vida|General|News|Sports|Movies|Music|Entertainment|Kids|Documentary|Animation)$/i.test(
    ch.group || ''
  );
}

export function enrichCatalogChannels(channels) {
  const kept = [];
  for (const ch of channels) {
    if (isExcludedAdultChannel(ch)) continue;
    const cleanSources = (ch.sources || []).filter(
      (s) => s?.url && !/^yt(live)?:\/\//i.test(s.url) && !EXCLUDED_STREAM_URL_RE.test(s.url)
    );
    if (cleanSources.length === 0) continue;
    ch.sources = cleanSources;

    const slot = matchLineup66Slot(ch);
    if (slot) {
      ch.lineupRank = slot.rank;
      ch.isDirectv = true;
      if (slot.isPrincipal) {
        ch.isPrincipal = true;
      } else {
        ch.isPrincipal = Boolean(isExpandedPrincipalChannel(ch));
      }
      if (slot.group) {
        ch.group = slot.group;
      }
    } else {
      ch.isPrincipal = Boolean(ch.isPrincipal || isExpandedPrincipalChannel(ch));
      const dtvRule = matchDirectvRule(ch);
      const better = normalizeGroupTitle(ch.group, {
        directvRule: dtvRule,
        name: ch.name
      });
      if (better) {
        ch.group = better;
      }
    }
    ch.is247 = is247Channel(ch);
    kept.push(ch);
  }
  if (kept.length !== channels.length) {
    channels.length = 0;
    channels.push(...kept);
  }
  return channels;
}

export async function loadCatalogFile(catalogPath) {
  try {
    const raw = await fs.readFile(catalogPath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.channels)) {
      parsed.channels = enrichCatalogChannels(parsed.channels);
      return parsed;
    }
  } catch (err) {
    console.warn(`[catalog] No se pudo leer ${catalogPath}: ${err.message}`);
  }
  return null;
}

export async function saveCatalogFile(catalogPath, channels) {
  const payload = {
    updatedAt: new Date().toISOString(),
    channels
  };
  const tmp = `${catalogPath}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(payload), 'utf8');
  await fs.rename(tmp, catalogPath);
  return payload;
}

export function summarizeCatalog(channels, state = {}) {
  let okSources = 0;
  let staleSources = 0;
  let geoSources = 0;
  let deadSources = 0;
  let timeoutSources = 0;
  let unknownSources = 0;
  let liveChannels = 0;
  let principalesTotal = 0;
  let principalesLive = 0;

  for (const ch of channels) {
    if (ch.isPrincipal) principalesTotal++;
    let hasLive = false;
    for (const s of ch.sources) {
      if (s.status === 'ok') {
        okSources++;
        hasLive = true;
      } else if (s.status === 'stale') {
        staleSources++;
        hasLive = true;
      } else if (s.status === 'geo') {
        geoSources++;
      } else if (s.status === 'dead') {
        deadSources++;
      } else if (s.status === 'timeout') {
        timeoutSources++;
      } else {
        unknownSources++;
      }
    }
    if (hasLive) {
      liveChannels++;
      if (ch.isPrincipal) principalesLive++;
    }
  }

  return {
    totalChannels: channels.length,
    liveChannels,
    principalesLive,
    principalesTotal,
    sourcesStats: {
      ok: okSources,
      stale: staleSources,
      geo: geoSources,
      dead: deadSources,
      timeout: timeoutSources,
      unknown: unknownSources
    },
    checking: Boolean(state.checking),
    checkingProgress: state.checkingProgress || null,
    lastCheckAt: state.lastCheckAt || null
  };
}

export function formatCheckTable(channels, { onlyPrincipales = false } = {}) {
  const target = onlyPrincipales
    ? channels.filter((c) => c.isPrincipal)
    : channels;

  const lines = [];
  const header = `${'Canal'.padEnd(22)} | ${'Sources OK/Total'.padEnd(16)} | ${'Mejor latencia'}`;
  lines.push(header);
  lines.push('-'.repeat(header.length + 4));

  for (const ch of target) {
    const okCount = ch.sources.filter((s) => s.status === 'ok').length;
    const staleCount = ch.sources.filter((s) => s.status === 'stale').length;
    const total = ch.sources.length;
    const liveSources = ch.sources.filter(
      (s) => (s.status === 'ok' || s.status === 'stale') && typeof s.latency === 'number'
    );
    const bestLatency =
      liveSources.length > 0
        ? `${Math.min(...liveSources.map((s) => s.latency))} ms`
        : '-';
    const okStr =
      staleCount > 0
        ? `${okCount}+${staleCount}s / ${total}`
        : `${okCount} / ${total}`;
    lines.push(`${ch.name.slice(0, 22).padEnd(22)} | ${okStr.padEnd(16)} | ${bestLatency}`);
  }
  return lines.join('\n');
}

export async function runHealthCheckOnChannels(
  channels,
  {
    filterFn = null,
    concurrency = GLOBAL_CONCURRENCY,
    timeoutMs = undefined,
    staleDelayMs = undefined,
    retries = undefined,
    onProgress = null,
    signal = null
  } = {}
) {
  const tasks = [];
  for (const ch of channels) {
    if (filterFn && !filterFn(ch)) continue;
    for (let i = 0; i < ch.sources.length; i++) {
      tasks.push({ channel: ch, sourceIndex: i });
    }
  }

  let completed = 0;
  const total = tasks.length;

  await runWithConcurrency(
    tasks,
    async (task) => {
      if (signal?.aborted) return;
      const src = task.channel.sources[task.sourceIndex];
      const updated = await checkSource(src, { timeoutMs, staleDelayMs, retries });
      task.channel.sources[task.sourceIndex] = updated;
      completed++;
      if (onProgress && (completed % 25 === 0 || completed === total)) {
        onProgress({ completed, total });
      }
    },
    concurrency
  );

  for (const ch of channels) {
    if (!filterFn || filterFn(ch)) {
      ch.sources = sortChannelSources(ch.sources);
    }
  }
}

export function buildCatalogIndexes(channels) {
  const channelById = new Map();
  const headerByUrl = new Map();
  const headerProfileById = new Map();

  for (const ch of channels) {
    channelById.set(ch.id, ch);
    for (const s of ch.sources) {
      if (s.userAgent || s.referrer) {
        headerByUrl.set(s.url, {
          userAgent: s.userAgent || '',
          referrer: s.referrer || ''
        });
        const sid = crypto
          .createHash('sha1')
          .update(`${s.userAgent || ''}|${s.referrer || ''}`)
          .digest('hex')
          .slice(0, 12);
        headerProfileById.set(sid, {
          userAgent: s.userAgent || '',
          referrer: s.referrer || ''
        });
      }
    }
  }

  return { channelById, headerByUrl, headerProfileById };
}

export function getCatalogPath(rootDir) {
  return path.join(rootDir, 'catalog.json');
}

export function getSourcesPath(rootDir) {
  return path.join(rootDir, 'sources.json');
}

export function getSeedCatalogPath(rootDir) {
  return path.join(rootDir, 'lib', 'seed-catalog.json');
}

