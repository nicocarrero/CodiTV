import express from 'express';
import compression from 'compression';
import crypto from 'node:crypto';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import {
  buildZappingLineup,
  CATEGORY_ORDER,
  channelMatchesQuery,
  EXCLUDED_STREAM_URL_RE,
  isCuratedLineupChannel,
  isExcludedAdultChannel
} from './lib/m3u.js';
import {
  DEFAULT_CHROME_UA,
  buildSourceHeaders,
  checkChannelSources,
  fetchWithRedirects,
  isSafePublicUrl,
  rewriteM3u8Playlist,
  sortChannelSources
} from './lib/health.js';
import {
  FOUR_HOURS_MS,
  buildCatalogIndexes,
  formatCheckTable,
  getCatalogPath,
  getSeedCatalogPath,
  getSourcesPath,
  ingestAllSources,
  isExtendedLiveTier,
  isPriorityChannel,
  loadCatalogFile,
  loadPlutoEpgCache,
  loadSources,
  runHealthCheckOnChannels,
  saveCatalogFile,
  saveSources,
  summarizeCatalog
} from './lib/catalog.js';
import { resolvePlutoStreamInfo } from './lib/pluto.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const SOURCES_PATH = getSourcesPath(__dirname);
const CATALOG_PATH = getCatalogPath(__dirname);
const SEED_CATALOG_PATH = getSeedCatalogPath(__dirname);

export function obfuscateUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('cdx:')) return url;
  const b = Buffer.from(url, 'utf8');
  const shifted = Buffer.from(b.map((x) => x ^ 0x5a));
  return 'cdx:' + shifted.toString('base64url');
}

export function deobfuscateUrl(val) {
  if (!val || typeof val !== 'string') return '';
  if (!val.startsWith('cdx:')) return val;
  try {
    const b64 = val.slice(4);
    const bin = Buffer.from(b64, 'base64url');
    const bytes = Buffer.from(bin.map((x) => x ^ 0x5a));
    return bytes.toString('utf8');
  } catch {
    return val;
  }
}

const app = express();
app.set('trust proxy', true);
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '256kb' }));

let channels = [];
let indexes = buildCatalogIndexes(channels);
let catalogVersion = 1;
const channelsResponseCache = new Map();
let checkAbortController = null;
const checkState = {
  checking: false,
  checkingProgress: null,
  lastCheckAt: null
};

function refreshIndexes() {
  indexes = buildCatalogIndexes(channels);
  catalogVersion++;
  channelsResponseCache.clear();
}

function getHeaderProfileForRequest(targetUrl, sid, cid) {
  if (sid && indexes.headerProfileById.has(sid)) {
    return indexes.headerProfileById.get(sid);
  }
  if (indexes.headerByUrl.has(targetUrl)) {
    return indexes.headerByUrl.get(targetUrl);
  }
  if (cid && indexes.channelById.has(cid)) {
    const ch = indexes.channelById.get(cid);
    const matching = ch.sources.find((s) => s.url === targetUrl && (s.userAgent || s.referrer));
    if (matching) {
      return { userAgent: matching.userAgent || '', referrer: matching.referrer || '' };
    }
    const anyCustom = ch.sources.find((s) => s.userAgent || s.referrer);
    if (anyCustom) {
      return { userAgent: anyCustom.userAgent || '', referrer: anyCustom.referrer || '' };
    }
  }
  return {};
}

function makeSid(profile) {
  if (!profile || (!profile.userAgent && !profile.referrer)) return '';
  return crypto
    .createHash('sha1')
    .update(`${profile.userAgent || ''}|${profile.referrer || ''}`)
    .digest('hex')
    .slice(0, 12);
}

function verifyAdminToken(req) {
  const configured = process.env.ADMIN_TOKEN || '';
  if (!configured) {
    return { ok: false, status: 503, error: 'ADMIN_TOKEN no configurado en el servidor' };
  }
  const provided = req.get('X-Admin-Token') || '';
  const bufA = Buffer.from(configured);
  const bufB = Buffer.from(provided);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return { ok: false, status: 401, error: 'Token de administrador inválido' };
  }
  return { ok: true };
}

async function runFullIngestAndCheck({ forceAll = false } = {}) {
  if (checkAbortController) {
    checkAbortController.abort();
  }
  checkAbortController = new AbortController();
  const signal = checkAbortController.signal;

  checkState.checking = true;
  checkState.checkingProgress = { phase: 'ingest', completed: 0, total: 0 };

  try {
    const sources = await loadSources(SOURCES_PATH);
    const freshChannels = await ingestAllSources(sources);
    if (signal.aborted) return;

    channels = freshChannels;
    refreshIndexes();

    // Phase 1: Priority check (Principales + Argentina + regional sources)
    checkState.checkingProgress = { phase: 'priority', completed: 0, total: 0 };
    await runHealthCheckOnChannels(channels, {
      filterFn: isPriorityChannel,
      signal,
      onProgress: (p) => {
        checkState.checkingProgress = { phase: 'priority', ...p };
      }
    });
    if (signal.aborted) return;

    checkState.lastCheckAt = new Date().toISOString();
    await saveCatalogFile(CATALOG_PATH, channels);
    console.log('\n[health-check] Resumen ⭐ Principales:');
    console.log(formatCheckTable(channels, { onlyPrincipales: true }));

    // Phase 2: Background check for remaining worldwide channels (non-blocking)
    if (forceAll || channels.some((c) => !isPriorityChannel(c))) {
      checkState.checkingProgress = { phase: 'background', completed: 0, total: 0 };
      let sinceSave = 0;
      const extIds = new Set(
        channels.filter((c) => isExtendedLiveTier(c)).slice(0, 1200).map((c) => c.id)
      );
      runHealthCheckOnChannels(channels, {
        filterFn: (c) => extIds.has(c.id),
        concurrency: 25,
        timeoutMs: 4500,
        staleDelayMs: 0,
        retries: 0,
        signal,
        onProgress: async (p) => {
          checkState.checkingProgress = { phase: 'extended', ...p };
          sinceSave += 25;
          if (sinceSave >= 150) {
            sinceSave = 0;
            await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
          }
        }
      })
        .then(async () => {
          if (signal.aborted) return;
          await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
          return runHealthCheckOnChannels(channels, {
            filterFn: (c) => !isPriorityChannel(c) && !extIds.has(c.id),
            concurrency: 25,
            timeoutMs: 4500,
            staleDelayMs: 0,
            retries: 0,
            signal,
            onProgress: async (p) => {
              checkState.checkingProgress = { phase: 'background', ...p };
              sinceSave += 25;
              if (sinceSave >= 250) {
                sinceSave = 0;
                await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
              }
            }
          });
        })
        .then(async () => {
          if (!signal.aborted) {
            checkState.lastCheckAt = new Date().toISOString();
            await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
            console.log('[health-check] Verificación completa finalizada.');
          }
        })
        .catch((err) => console.error('[health-check] Error en fase background:', err))
        .finally(() => {
          if (!signal.aborted) {
            checkState.checking = false;
            checkState.checkingProgress = null;
          }
        });
      return;
    }
    if (!signal.aborted) {
      checkState.checking = false;
      checkState.checkingProgress = null;
    }
  } catch (err) {
    console.error('[startup] Error en ingesta/verificación:', err);
    if (!signal.aborted) {
      checkState.checking = false;
      checkState.checkingProgress = null;
    }
  }
}

async function initCatalog() {
  let cached = await loadCatalogFile(CATALOG_PATH);
  if (!cached || !cached.channels || cached.channels.length === 0) {
    console.log('[catalog] catalog.json no encontrado o sin canales, cargando seed-catalog.json de respaldo...');
    cached = await loadCatalogFile(SEED_CATALOG_PATH);
    if (cached && cached.channels && cached.channels.length > 0) {
      saveCatalogFile(CATALOG_PATH, cached.channels).catch(() => {});
    }
  }
  if (cached && cached.channels && cached.channels.length > 0) {
    channels = cached.channels.map((ch) => ({
      ...ch,
      sources: sortChannelSources(ch.sources || [])
    }));
    refreshIndexes();
    checkState.lastCheckAt = cached.updatedAt || null;
    const ageMs = cached.updatedAt ? Date.now() - Date.parse(cached.updatedAt) : Infinity;
    const summary = summarizeCatalog(channels, checkState);
    console.log(
      `[catalog] Cargado catálogo instantáneamente: ${summary.liveChannels}/${summary.totalChannels} canales con señal viva`
    );
    console.log(formatCheckTable(channels, { onlyPrincipales: true }));
    if (ageMs < FOUR_HOURS_MS) {
      return false;
    }
    console.log('[catalog] Caché mayor a 4h, ejecutando re-verificación en segundo plano...');
  }
  return true;
}

// Serve static frontend from /public (never cache HTML entry point)
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: '1h',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
      }
    }
  })
);

// GET /api/channels
app.get('/api/channels', (req, res) => {
  const includeOffline = req.query.all === '1' || req.query.all === 'true';
  const scopeAllLive = req.query.scope === 'all' || includeOffline;
  const only247 = req.query.only247 === '1' || req.query.only247 === 'true';
  const groupFilter = typeof req.query.group === 'string' ? req.query.group.trim() : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  const cacheKey = `${catalogVersion}|${checkState.checking ? 1 : 0}|${includeOffline ? 1 : 0}|${scopeAllLive ? 1 : 0}|${only247 ? 1 : 0}|${groupFilter}|${q}`;
  let cachedEntry = channelsResponseCache.get(cacheKey);
  if (!cachedEntry) {
    const isZeroBwLiveSource = (s) =>
      s?.status === 'ok' &&
      (/^https:\/\//i.test(s.url || '') ||
        (s.url || '').startsWith('/api/nuvia-stream/') ||
        (s.url || '').startsWith('/api/pluto-stream/')) &&
      !/(opencaster\.com|canal10junin-100056)/i.test(s.url || '') &&
      !EXCLUDED_STREAM_URL_RE.test(s.url || '');

    const isLiveChannel = (ch) =>
      !isExcludedAdultChannel(ch) &&
      (includeOffline
        ? (ch.sources || []).some((s) => s.status === 'ok')
        : (ch.sources || []).some(isZeroBwLiveSource));

    let basePool = includeOffline
      ? channels.filter((ch) => !isExcludedAdultChannel(ch))
      : channels.filter(isLiveChannel);
    if (!scopeAllLive) {
      const curated = basePool.filter(isCuratedLineupChannel);
      if (curated.length > 0) basePool = curated;
    }

    let list = basePool;
    if (only247) {
      list = list.filter((ch) => Boolean(ch.is247));
    }
    if (groupFilter && groupFilter !== 'Todos' && groupFilter !== 'Todas') {
      list = list.filter((ch) => ch.group === groupFilter);
    }
    if (q) {
      list = list.filter((ch) => channelMatchesQuery(ch, q));
    }

    // Compute unique ordered categories from the active base availability list
    const groupCounts = new Map();
    let count247 = 0;
    for (const ch of basePool) {
      if (ch.is247) count247++;
      const g = ch.group || 'Otros';
      groupCounts.set(g, (groupCounts.get(g) || 0) + 1);
    }
    const catOrder = new Map(CATEGORY_ORDER.map((c, i) => [c, i]));
    const categories = Array.from(groupCounts.keys()).sort((a, b) => {
      const ia = catOrder.has(a) ? catOrder.get(a) : 999;
      const ib = catOrder.has(b) ? catOrder.get(b) : 999;
      if (ia !== ib) return ia - ib;
      return a.localeCompare(b, 'es');
    });

    const zappingIds = buildZappingLineup(basePool).map((ch) => ch.id);

    const pickCleanSources = (sources) => {
      const nonLegacy = (sources || []).filter(
        (s) =>
          !/^yt(live)?:\/\//i.test(s.url || '') &&
          !EXCLUDED_STREAM_URL_RE.test(s.url || '')
      );
      if (includeOffline) return nonLegacy;
      return nonLegacy.filter(isZeroBwLiveSource).slice(0, 3);
    };

    const maskedList = list.map((ch) => ({
      id: ch.id,
      tvgId: ch.tvgId || '',
      name: ch.name,
      logo: ch.logo || '',
      group: ch.group || 'Otros',
      quality: ch.quality || '',
      ...(Array.isArray(ch.aliases) && ch.aliases.length > 0 ? { aliases: ch.aliases } : {}),
      isPrincipal: Boolean(ch.isPrincipal),
      is247: Boolean(ch.is247),
      sources: pickCleanSources(ch.sources).map((s) => {
        const out = {
          url: obfuscateUrl(s.url),
          status: s.status
        };
        if (s.server) out.server = s.server;
        if (s.quality) out.quality = s.quality;
        if (s.referrer) out.referrer = s.referrer;
        if (s.userAgent) out.userAgent = s.userAgent;
        if (typeof s.latency === 'number') out.latency = s.latency;
        return out;
      })
    }));

    const jsonBody = JSON.stringify({
      total: maskedList.length,
      categories,
      categoryCounts: Object.fromEntries(groupCounts),
      count247,
      zappingIds,
      checking: checkState.checking,
      channels: maskedList
    });
    const etag = `"v${catalogVersion}-${crypto.createHash('sha1').update(jsonBody).digest('hex').slice(0, 12)}"`;
    if (channelsResponseCache.size > 40) channelsResponseCache.clear();
    cachedEntry = { jsonBody, etag };
    channelsResponseCache.set(cacheKey, cachedEntry);
  }

  res.setHeader('ETag', cachedEntry.etag);
  res.setHeader('Cache-Control', checkState.checking ? 'no-cache' : 'public, max-age=20');
  if (req.headers['if-none-match'] === cachedEntry.etag) {
    return res.status(304).end();
  }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.status(200).send(cachedEntry.jsonBody);
});

// GET /api/health
app.get('/api/health', (_req, res) => {
  res.json(summarizeCatalog(channels, checkState));
});

const nuviaStreamCache = new Map();
const agendaCache = new Map();

async function resolveNuviaStreamInfo(sourceId) {
  const cleanId = String(sourceId || '').replace(/\.m3u8$/i, '').trim();
  if (!/^[a-f0-9-]{8,64}$/i.test(cleanId)) {
    throw new Error('Identificador de señal inválido');
  }
  const now = Date.now();
  const cached = nuviaStreamCache.get(cleanId);
  if (cached && cached.expiresAtMs > now) {
    return cached.data;
  }

  const upstream = await fetch(`https://nuvia.jns.lol/api/channels/${encodeURIComponent(cleanId)}/stream`, {
    headers: {
      'User-Agent': DEFAULT_CHROME_UA,
      Accept: 'application/json'
    },
    signal: AbortSignal.timeout(8000)
  });
  if (!upstream.ok) {
    throw new Error(`Señal no disponible (${upstream.status})`);
  }
  const raw = await upstream.json();
  if (!raw?.playUrl) {
    throw new Error('Señal sin flujo de video activo');
  }
  const playUrl = raw.playUrl.startsWith('http')
    ? raw.playUrl
    : `https://nuvia.jns.lol${raw.playUrl}`;
  const info = {
    type: raw.type === 'dash' ? 'dash' : 'hls',
    playUrl,
    clearKeys: raw.clearKeys && typeof raw.clearKeys === 'object' ? raw.clearKeys : null,
    channelKey: raw.channelKey || '',
    expiresAt: raw.expiresAt || null
  };
  const expMs = raw.expiresAt ? Date.parse(raw.expiresAt) - 15000 : now + 45000;
  nuviaStreamCache.set(cleanId, {
    data: info,
    expiresAtMs: Math.max(now + 10000, Math.min(expMs, now + 60000))
  });
  return info;
}

// GET /api/nuvia-stream/:sourceId (returns JSON metadata if ?json=1, else 302 redirect to direct CDN)
app.get(['/api/nuvia-stream/:sourceId', '/api/nuvia-stream/:sourceId.m3u8'], async (req, res) => {
  try {
    const info = await resolveNuviaStreamInfo(req.params.sourceId);
    res.set('Cache-Control', 'no-store');
    if (req.query.json === '1' || req.query.json === 'true') {
      return res.json(info);
    }
    return res.redirect(302, info.playUrl);
  } catch (err) {
    return res.status(502).json({ error: err.message || 'No se pudo resolver la señal' });
  }
});

// GET /api/pluto-stream/:channelId (rewrites Pluto v4 master manifest with seg=0 so video segments stream direct from CDN)
app.get(['/api/pluto-stream/:channelId', '/api/pluto-stream/:channelId.m3u8'], async (req, res) => {
  try {
    let info = await resolvePlutoStreamInfo(req.params.channelId);
    let upstream = await fetch(info.streamUrl, {
      headers: info.headers,
      signal: AbortSignal.timeout(9000)
    });
    if (upstream.status === 401 || upstream.status === 403) {
      await upstream.body?.cancel().catch(() => {});
      info = await resolvePlutoStreamInfo(req.params.channelId, { forceRefresh: true });
      upstream = await fetch(info.streamUrl, {
        headers: info.headers,
        signal: AbortSignal.timeout(9000)
      });
    }
    if (!upstream.ok) {
      await upstream.body?.cancel().catch(() => {});
      return res.status(502).json({ error: `Pluto TV devolvió ${upstream.status}` });
    }
    const text = await upstream.text();
    if (!text.includes('#EXTM3U') || /ptv_takedownslates|takedownslate|slate_loop/i.test(text)) {
      return res.status(502).json({ error: 'Canal de Pluto TV sin programación activa' });
    }
    const finalUrl = upstream.url || info.streamUrl;
    const rewritten = rewriteM3u8Playlist(text, finalUrl, '/proxy?seg=0&url=', { proxySegments: false });
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/vnd.apple.mpegurl; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    return res.status(200).send(rewritten);
  } catch (err) {
    return res.status(502).json({ error: err.message || 'No se pudo reproducir canal de Pluto TV' });
  }
});

// GET /api/epg (current and next program guide from Pluto AR timelines)
app.get('/api/epg', async (_req, res) => {
  try {
    const epg = await loadPlutoEpgCache();
    const now = Date.now();
    const nowPlaying = {};
    for (const [tvgId, items] of Object.entries(epg.channels || {})) {
      if (!Array.isArray(items) || items.length === 0) continue;
      const current = items.find((it) => it.start <= now && it.stop > now) || items[0];
      const next = items.find((it) => it.start >= (current?.stop || now));
      if (current) {
        nowPlaying[tvgId] = {
          title: current.title,
          desc: current.desc || '',
          start: current.start,
          stop: current.stop,
          nextTitle: next?.title || ''
        };
      }
    }
    res.set('Cache-Control', 'public, max-age=60');
    return res.json({ updatedAt: epg.updatedAt || null, nowPlaying });
  } catch {
    return res.json({ updatedAt: null, nowPlaying: {} });
  }
});

// GET /api/agenda?day=today|tomorrow (live & upcoming sports schedule)
app.get('/api/agenda', async (req, res) => {
  const day = req.query.day === 'tomorrow' ? 'tomorrow' : 'today';
  const now = Date.now();
  const cached = agendaCache.get(day);
  if (cached && now - cached.fetchedAt < 60 * 1000) {
    return res.json(cached.data);
  }
  try {
    const upstream = await fetch(`https://nuvia.jns.lol/api/events?day=${day}`, {
      headers: {
        'User-Agent': DEFAULT_CHROME_UA,
        Accept: 'application/json'
      },
      signal: AbortSignal.timeout(9000)
    });
    if (!upstream.ok) {
      if (cached) return res.json(cached.data);
      return res.status(502).json({ error: `No se pudo obtener la agenda (${upstream.status})` });
    }
    const raw = await upstream.json();
    const data = {
      day,
      updatedAt: new Date().toISOString(),
      events: Array.isArray(raw?.events) ? raw.events : []
    };
    agendaCache.set(day, { data, fetchedAt: now });
    res.set('Cache-Control', 'public, max-age=30');
    return res.json(data);
  } catch (err) {
    if (cached) return res.json(cached.data);
    return res.status(502).json({ error: err.message || 'Error consultando agenda deportiva' });
  }
});

// POST /api/recheck/:id
app.post('/api/recheck/:id', async (req, res) => {
  const channel = indexes.channelById.get(req.params.id);
  if (!channel) {
    return res.status(404).json({ error: 'Canal no encontrado' });
  }
  await checkChannelSources(channel);
  catalogVersion++;
  channelsResponseCache.clear();
  await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
  res.json({
    channel: {
      ...channel,
      sources: channel.sources.map((s) => ({
        ...s,
        url: obfuscateUrl(s.url)
      }))
    }
  });
});

// GET /api/sources
app.get('/api/sources', async (_req, res) => {
  try {
    const sources = await loadSources(SOURCES_PATH);
    res.json({ sources });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/sources
app.post('/api/sources', async (req, res) => {
  const auth = verifyAdminToken(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const url = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
  const enabled = req.body?.enabled !== false;

  if (!name || !url || !isSafePublicUrl(url)) {
    return res.status(400).json({ error: 'Se requiere name y url http/https pública válida' });
  }

  const sources = await loadSources(SOURCES_PATH);
  const existing = sources.find((s) => s.url === url);
  if (existing) {
    existing.name = name;
    existing.enabled = enabled;
  } else {
    sources.push({
      id: undefined,
      name,
      url,
      enabled
    });
  }

  const saved = await saveSources(SOURCES_PATH, sources);
  // Trigger re-ingest + re-check in background (and wait briefly for ingestion of fast lists)
  await runFullIngestAndCheck();
  res.status(201).json({
    sources: saved,
    summary: summarizeCatalog(channels, checkState)
  });
});

// DELETE /api/sources/:id
app.delete('/api/sources/:id', async (req, res) => {
  const auth = verifyAdminToken(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const targetId = req.params.id;
  const sources = await loadSources(SOURCES_PATH);
  const filtered = sources.filter((s, idx) => s.id !== targetId && String(idx) !== targetId);

  if (filtered.length === sources.length) {
    return res.status(404).json({ error: 'Fuente no encontrada' });
  }

  const saved = await saveSources(SOURCES_PATH, filtered);
  await runFullIngestAndCheck();
  res.json({
    sources: saved,
    summary: summarizeCatalog(channels, checkState)
  });
});

// CORS preflight for /proxy
app.options('/proxy', (_req, res) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range, Origin, Accept'
  });
  res.status(204).end();
});

// GET /proxy?url=...
app.get('/proxy', async (req, res) => {
  let rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
  if (rawUrl.startsWith('cdx:')) {
    rawUrl = deobfuscateUrl(rawUrl);
  }
  const cid = typeof req.query.cid === 'string' ? req.query.cid : '';
  const sidParam = typeof req.query.sid === 'string' ? req.query.sid : '';

  if (!isSafePublicUrl(rawUrl)) {
    return res.status(400).json({ error: 'URL inválida o no permitida' });
  }

  const profile = getHeaderProfileForRequest(rawUrl, sidParam, cid);
  const sid = sidParam || makeSid(profile);
  const headers = buildSourceHeaders(profile);
  try {
    const targetHost = new URL(rawUrl).hostname.toLowerCase();
    if (
      targetHost === 'pluto.tv' ||
      targetHost.endsWith('.pluto.tv') ||
      targetHost === 'plutotv.net' ||
      targetHost.endsWith('.plutotv.net')
    ) {
      headers['X-Forwarded-For'] = '181.46.0.1';
    }
  } catch {
    // ignore URL parse error (already validated by isSafePublicUrl)
  }
  if (req.headers.range) {
    headers['Range'] = req.headers.range;
  }

  try {
    const { res: upstream, finalUrl } = await fetchWithRedirects(rawUrl, headers, {
      timeoutMs: 12000,
      maxRedirects: 3
    });

    const contentType = upstream.headers.get('content-type') || '';
    const isPlaylist =
      /mpegurl/i.test(contentType) ||
      /\.m3u8?(\?|$)/i.test(finalUrl);

    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Expose-Headers': 'Content-Length, Content-Type',
      'Cache-Control': 'no-store'
    });

    if (!upstream.ok) {
      await upstream.body?.cancel().catch(() => {});
      return res.status(upstream.status).end();
    }

    if (isPlaylist) {
      const text = await upstream.text();
      if (text.trimStart().startsWith('#EXTM3U')) {
        const proxySegments =
          req.query.seg === '1'
            ? true
            : req.query.seg === '0'
            ? false
            : Boolean(profile.userAgent || profile.referrer);
        const segFlag = proxySegments ? '1' : '0';
        const proxyPrefix = sid
          ? `/proxy?seg=${segFlag}&sid=${encodeURIComponent(sid)}&url=`
          : `/proxy?seg=${segFlag}&url=`;
        const rewritten = rewriteM3u8Playlist(text, finalUrl, proxyPrefix, { proxySegments });
        res.setHeader('Content-Type', 'application/vnd.apple.mpegurl; charset=utf-8');
        return res.status(200).send(rewritten);
      }
      res.setHeader('Content-Type', contentType || 'text/plain; charset=utf-8');
      return res.status(200).send(text);
    }

    if (contentType) {
      res.setHeader('Content-Type', contentType);
    }
    const contentLength = upstream.headers.get('content-length');
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }
    res.status(upstream.status);

    if (!upstream.body) {
      return res.end();
    }

    const nodeStream = Readable.fromWeb(upstream.body);
    req.on('close', () => {
      nodeStream.destroy();
    });
    nodeStream.on('error', () => {
      if (!res.headersSent) res.status(502);
      res.end();
    });
    nodeStream.pipe(res);
  } catch (err) {
    if (!res.headersSent) {
      res.status(502).json({ error: `Error en proxy: ${err.message}` });
    } else {
      res.end();
    }
  }
});

// SPA fallback to public/index.html
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const needsRefresh = await initCatalog();
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[CodiTV] Servidor escuchando en http://0.0.0.0:${PORT}`);
  if (needsRefresh) {
    runFullIngestAndCheck().catch((err) => console.error(err));
  }
  // Periodic 4-hour re-verification
  setInterval(() => {
    console.log('[scheduler] Re-verificación periódica cada 4 horas...');
    runFullIngestAndCheck().catch((err) => console.error(err));
  }, FOUR_HOURS_MS);
});

export default app;
