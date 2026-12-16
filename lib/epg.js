import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { normalizeChannelName, normalizeTvgId } from './m3u.js';
import { DEFAULT_CHROME_UA } from './health.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLUTO_EPG_CACHE_PATH = path.join(ROOT_DIR, '.pluto-epg-cache.json');
const EPG_DISK_CACHE_PATH = path.join(ROOT_DIR, '.epg-cache.json');

export const EPG_REFRESH_MS = 3 * 60 * 60 * 1000;

export const EPG_SOURCES = [
  {
    name: 'DarkCristian Argentina EPG',
    url: 'https://raw.githubusercontent.com/DarkCristian/IPTV-Argentina-EPG/main/epg.xml.gz',
    priority: 1
  },
  {
    name: 'EPGShare AR1 (DirecTV/Cable)',
    url: 'https://epgshare01.online/epgshare01/epg_ripper_AR1.xml.gz',
    priority: 2
  }
];

function decodeXmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .trim();
}

export function parseXmltvDate(raw) {
  if (!raw || typeof raw !== 'string') return 0;
  const m = raw.trim().match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(?:\s*([+-]\d{2}):?(\d{2}))?/);
  if (!m) return 0;
  const [, y, mo, d, h, mi, s, tzH, tzM] = m;
  const utcMs = Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s));
  if (!tzH) return utcMs;
  const sign = tzH.startsWith('-') ? -1 : 1;
  const absH = Math.abs(parseInt(tzH, 10));
  const absM = parseInt(tzM || '0', 10);
  const offsetMs = sign * (absH * 60 + absM) * 60 * 1000;
  return utcMs - offsetMs;
}

function normalizeEpgAlias(raw) {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\b(canal|argentina|latinoamerica|latin america|panregional|south|atlantic|sur|hd|sd|ar)\b/g, ' ')
    .replace(/[^a-z0-9+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseXmltv(xmlString, { minStartMs = 0, maxStopMs = Infinity } = {}) {
  if (!xmlString || typeof xmlString !== 'string') {
    return { channels: [], programmesById: {} };
  }

  const channels = [];
  const channelRegex = /<channel\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/channel>/gi;
  let cm;
  while ((cm = channelRegex.exec(xmlString)) !== null) {
    const id = decodeXmlEntities(cm[1]);
    const inner = cm[2];
    const dnMatch = inner.match(/<display-name[^>]*>([^<]+)<\/display-name>/i);
    const displayName = dnMatch ? decodeXmlEntities(dnMatch[1]) : id;
    channels.push({ id, displayName });
  }

  const programmesById = {};
  const progRegex = /<programme\s+start="([^"]+)"\s+stop="([^"]+)"\s+channel="([^"]+)"[^>]*>([\s\S]*?)<\/programme>/gi;
  let pm;
  while ((pm = progRegex.exec(xmlString)) !== null) {
    const start = parseXmltvDate(pm[1]);
    const stop = parseXmltvDate(pm[2]);
    if (!start || !stop || stop <= start) continue;
    if (stop < minStartMs || start > maxStopMs) continue;

    const channelId = decodeXmlEntities(pm[3]);
    const inner = pm[4];
    const titleMatch = inner.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleMatch) continue;
    const title = decodeXmlEntities(titleMatch[1].replace(/<[^>]+>/g, ''));
    if (!title || /^no data$/i.test(title) || /^sin informaci[oó]n$/i.test(title)) continue;

    const descMatch = inner.match(/<desc[^>]*>([\s\S]*?)<\/desc>/i);
    const desc = descMatch ? decodeXmlEntities(descMatch[1].replace(/<[^>]+>/g, '')) : '';

    const key = channelId.toLowerCase();
    if (!programmesById[key]) programmesById[key] = [];
    programmesById[key].push({ title, desc, start, stop });
  }

  for (const key of Object.keys(programmesById)) {
    programmesById[key].sort((a, b) => a.start - b.start);
  }

  return { channels, programmesById };
}

const KNOWN_EPG_NAME_OVERRIDES = new Map([
  ['el trece', ['eltrece.ar@sd', 'canal.13.de.argentina.(el.trece).ar']],
  ['telefe', ['telefe.ar@sd', 'canal.telefé.(argentina).ar', 'canal.telefe.(argentina).ar']],
  ['america tv', ['americatv.ar@sd', 'canal.america.tv.(argentina).ar']],
  ['el nueve', ['elnueve.ar@sd']],
  ['tv publica', ['tvpublica.ar@sd', 'canal.televisión.pública.(argentina).ar', 'canal.television.publica.(argentina).ar']],
  ['tn', ['tn.ar@sd', 'todonoticias.ar@sd']],
  ['a24', ['a24.ar@sd']],
  ['c5n', ['c5n.ar@sd']],
  ['cronica tv', ['cronicatv.ar@sd']],
  ['canal 26', ['canal26.ar@sd']],
  ['net tv', ['nettv.ar@sd']],
  ['encuentro', ['encuentro.ar@sd']],
  ['paka paka', ['pakapaka.ar@sd', 'canal.pakapaka.ar']],
  ['deportv', ['deportv.ar@sd']],
  ['telemax', ['telemax.ar@sd']],
  ['magazine', ['ciudadmagazine.ar@sd', 'magazine.ar@sd']],
  ['tyc sports', ['canal.tyc.sports.ar', 'tycsports.ar@sd']],
  ['fox sports', ['foxsports.ar@sd']],
  ['espn premium', ['espnpremium.ar@sd']],
  ['espn', ['canal.espn.(argentina).ar']],
  ['espn 2', ['canal.espn.2.(bolivia).ar']],
  ['espn 3', ['canal.espn.3.(argentina).ar']],
  ['cartoon network', ['canal.cartoon.network.(argentina).ar']],
  ['cartoonito', ['canal.cartoonito.(argentina).ar']],
  ['disney channel', ['canal.disney.channel.(argentina).ar']],
  ['disney jr', ['canal.disney.junior.(argentina).ar']],
  ['discovery kids', ['canal.discovery.kids.(argentina).ar']],
  ['nick jr', ['canal.nick.jr..(argentina).ar']],
  ['hbo', ['canal.hbo.(argentina).ar']],
  ['hbo 2', ['canal.hbo.2.ar', 'canal.hbo.plus.ar']],
  ['hbo family', ['canal.hbo.family.latinoamérica.ar']],
  ['axn', ['canal.axn.(argentina).ar']],
  ['sony channel', ['canal.sony.(argentina).ar']],
  ['star channel', ['canal.star.channel.(argentina).ar']],
  ['warner channel', ['canal.warner.tv.(argentina).ar']],
  ['warner tv', ['canal.warner.tv.(argentina).ar']],
  ['space', ['canal.space.(argentina).ar']],
  ['tnt', ['canal.tnt.(argentina).ar']],
  ['cinecanal', ['canal.cinecanal.(argentina).ar']],
  ['animal planet', ['canal.animal.planet.(argentina).ar']],
  ['el gourmet', ['canal.elgourmet.ar']],
  ['mtv', ['canal.mtv.(argentina).ar']],
  ['htv', ['canal.htv.ar']],
  ['cnn en espanol', ['canal.cnn.en.español.ar']],
  ['a&e', ['canal.a&e.ar', 'aande.ar']],
  ['amc', ['canal.amc.ar']],
  ['lifetime', ['canal.lifetime.(argentina).ar']],
  ['mas chic', ['canal.más.chic.latinoamérica.ar']],
  ['las estrellas', ['canal.las.estrellas.(argentina).ar']],
  ['tve internacional', ['canal.tve.internacional.(televisión.española).ar']],
  ['24 horas', ['canal.24.horas.(tve).ar']],
  ['dw espanol', ['canal.dw.(latinoamérica).ar']]
]);

export function buildEpgIndex(datasets = []) {
  const programmesById = new Map();
  const aliasToKey = new Map();

  for (const ds of datasets) {
    if (!ds) continue;
    const chList = ds.channels || [];
    const progs = ds.programmesById || {};

    for (const [rawKey, list] of Object.entries(progs)) {
      if (!Array.isArray(list) || list.length === 0) continue;
      const key = rawKey.toLowerCase();
      if (!programmesById.has(key)) {
        programmesById.set(key, list);
      }
      const noAt = key.replace(/@[^@]*$/, '');
      if (noAt && !aliasToKey.has(`id:${noAt}`)) {
        aliasToKey.set(`id:${noAt}`, key);
      }
    }

    for (const ch of chList) {
      const key = String(ch.id || '').toLowerCase();
      if (!programmesById.has(key)) continue;
      const norm = normalizeChannelName(ch.displayName || ch.id);
      const simplified = normalizeEpgAlias(ch.displayName || ch.id);
      if (norm && !aliasToKey.has(`name:${norm}`)) aliasToKey.set(`name:${norm}`, key);
      if (simplified && !aliasToKey.has(`simple:${simplified}`)) aliasToKey.set(`simple:${simplified}`, key);
    }
  }

  return { programmesById, aliasToKey };
}

export function resolveEpgKeyForChannel(epgIndex, channel) {
  if (!epgIndex || !channel) return null;
  const { programmesById, aliasToKey } = epgIndex;

  if (channel.tvgId) {
    const rawId = String(channel.tvgId).trim().toLowerCase();
    if (programmesById.has(rawId)) return rawId;
    const baseId = normalizeTvgId(rawId);
    if (programmesById.has(baseId)) return baseId;
    if (aliasToKey.has(`id:${baseId}`)) return aliasToKey.get(`id:${baseId}`);
    if (programmesById.has(`${baseId}@sd`)) return `${baseId}@sd`;
    if (programmesById.has(`${baseId}@hd`)) return `${baseId}@hd`;
  }

  const normName = normalizeChannelName(channel.name || '');
  if (normName && KNOWN_EPG_NAME_OVERRIDES.has(normName)) {
    for (const candidate of KNOWN_EPG_NAME_OVERRIDES.get(normName)) {
      if (programmesById.has(candidate)) return candidate;
    }
  }

  if (normName && aliasToKey.has(`name:${normName}`)) {
    return aliasToKey.get(`name:${normName}`);
  }

  const simplified = normalizeEpgAlias(channel.name || '');
  if (simplified) {
    if (KNOWN_EPG_NAME_OVERRIDES.has(simplified)) {
      for (const candidate of KNOWN_EPG_NAME_OVERRIDES.get(simplified)) {
        if (programmesById.has(candidate)) return candidate;
      }
    }
    if (aliasToKey.has(`simple:${simplified}`)) {
      return aliasToKey.get(`simple:${simplified}`);
    }
  }

  return null;
}

export function getNowNextForChannel(epgIndex, channel, nowMs = Date.now()) {
  const key = resolveEpgKeyForChannel(epgIndex, channel);
  if (!key) return null;
  const list = epgIndex.programmesById.get(key);
  if (!list || list.length === 0) return null;

  let currentIdx = -1;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (item.start <= nowMs && item.stop > nowMs) {
      currentIdx = i;
      break;
    }
    if (item.start > nowMs) {
      break;
    }
  }

  if (currentIdx === -1) {
    const upcoming = list.find((item) => item.start > nowMs && item.start - nowMs <= 3 * 3600 * 1000);
    if (!upcoming) return null;
    return {
      now: null,
      next: {
        title: upcoming.title,
        desc: upcoming.desc || '',
        start: upcoming.start,
        stop: upcoming.stop
      }
    };
  }

  const curr = list[currentIdx];
  const nxt = list[currentIdx + 1];
  return {
    now: {
      title: curr.title,
      desc: curr.desc || '',
      start: curr.start,
      stop: curr.stop
    },
    next: nxt
      ? {
          title: nxt.title,
          desc: nxt.desc || '',
          start: nxt.start,
          stop: nxt.stop
        }
      : null
  };
}

export function getScheduleForChannel(epgIndex, channel, nowMs = Date.now(), limit = 12) {
  const key = resolveEpgKeyForChannel(epgIndex, channel);
  if (!key) return [];
  const list = epgIndex.programmesById.get(key) || [];
  return list
    .filter((item) => item.stop > nowMs)
    .slice(0, limit)
    .map((item) => ({
      title: item.title,
      desc: item.desc || '',
      start: item.start,
      stop: item.stop,
      isLive: item.start <= nowMs && item.stop > nowMs
    }));
}

async function fetchXmltvSource(source, minStartMs, maxStopMs) {
  try {
    const res = await fetch(source.url, {
      headers: { 'User-Agent': DEFAULT_CHROME_UA },
      signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) {
      console.warn(`[epg] ${source.name} respondió HTTP ${res.status}`);
      return null;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const xml = source.url.endsWith('.gz') || (buf[0] === 0x1f && buf[1] === 0x8b)
      ? zlib.gunzipSync(buf).toString('utf8')
      : buf.toString('utf8');
    const parsed = parseXmltv(xml, { minStartMs, maxStopMs });
    console.log(
      `[epg] ${source.name}: ${Object.keys(parsed.programmesById).length} canales con grilla vigente`
    );
    return parsed;
  } catch (err) {
    console.warn(`[epg] Error cargando ${source.name}: ${err.message}`);
    return null;
  }
}

async function loadPlutoEpgDataset() {
  try {
    const raw = await fs.readFile(PLUTO_EPG_CACHE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.channels && Date.now() - Date.parse(parsed.updatedAt || 0) < 4 * 3600 * 1000) {
      const channels = Object.keys(parsed.channels).map((id) => ({
        id,
        displayName: id.replace(/^pluto\.|\.ar$/g, '').replace(/-/g, ' ')
      }));
      return { channels, programmesById: parsed.channels };
    }
  } catch {
    // ignore missing cache
  }

  try {
    const now = new Date();
    const stop = new Date(now.getTime() + 6 * 3600 * 1000);
    const u = `https://api.pluto.tv/v2/channels.json?start=${encodeURIComponent(now.toISOString())}&stop=${encodeURIComponent(stop.toISOString())}`;
    const res = await fetch(u, {
      headers: {
        'User-Agent': DEFAULT_CHROME_UA,
        'X-Forwarded-For': '181.46.0.1'
      },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json)) return null;
    const channels = [];
    const programmesById = {};
    for (const ch of json) {
      if (!ch?.name || !Array.isArray(ch.timelines) || ch.timelines.length === 0) continue;
      const tvgId = `pluto.${String(ch.slug || ch._id || ch.name).toLowerCase()}.ar`;
      channels.push({ id: tvgId, displayName: String(ch.name).trim() });
      programmesById[tvgId] = ch.timelines
        .map((t) => ({
          title: String(t.title || '').trim(),
          desc: String(t.episode?.description || t.episode?.name || '').trim(),
          start: t.start ? Date.parse(t.start) : 0,
          stop: t.stop ? Date.parse(t.stop) : 0
        }))
        .filter((t) => t.title && t.start > 0 && t.stop > t.start);
    }
    return { channels, programmesById };
  } catch {
    return null;
  }
}

export async function loadOrRefreshEpg({ force = false } = {}) {
  const nowMs = Date.now();
  const minStartMs = nowMs - 4 * 3600 * 1000;
  const maxStopMs = nowMs + 28 * 3600 * 1000;

  if (!force) {
    try {
      const raw = await fs.readFile(EPG_DISK_CACHE_PATH, 'utf8');
      const cached = JSON.parse(raw);
      if (cached && cached.updatedAt && nowMs - Date.parse(cached.updatedAt) < EPG_REFRESH_MS) {
        const plutoDs = await loadPlutoEpgDataset();
        const datasets = [...(cached.datasets || [])];
        if (plutoDs) datasets.push(plutoDs);
        return buildEpgIndex(datasets);
      }
    } catch {
      // fetch fresh below
    }
  }

  const results = await Promise.all([
    ...EPG_SOURCES.map((src) => fetchXmltvSource(src, minStartMs, maxStopMs)),
    loadPlutoEpgDataset()
  ]);

  const xmlDatasets = results.slice(0, EPG_SOURCES.length).filter(Boolean);
  if (xmlDatasets.length > 0) {
    try {
      const tmp = `${EPG_DISK_CACHE_PATH}.tmp`;
      await fs.writeFile(
        tmp,
        JSON.stringify({ updatedAt: new Date().toISOString(), datasets: xmlDatasets }),
        'utf8'
      );
      await fs.rename(tmp, EPG_DISK_CACHE_PATH);
    } catch {
      // non-fatal
    }
  }

  return buildEpgIndex(results.filter(Boolean));
}
