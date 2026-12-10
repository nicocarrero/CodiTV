import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { buildZappingLineup, CATEGORY_ORDER, channelMatchesQuery, PRINCIPALES_GROUP } from './lib/m3u.js';
import {
  buildSourceHeaders,
  checkChannelSources,
  fetchWithRedirects,
  isSafePublicUrl,
  rewriteM3u8Playlist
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
  loadSources,
  runHealthCheckOnChannels,
  saveCatalogFile,
  saveSources,
  summarizeCatalog
} from './lib/catalog.js';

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
app.use(express.json({ limit: '256kb' }));

let channels = [];
let indexes = buildCatalogIndexes(channels);
let checkAbortController = null;
const checkState = {
  checking: false,
  checkingProgress: null,
  lastCheckAt: null
};

function refreshIndexes() {
  indexes = buildCatalogIndexes(channels);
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
    channels = cached.channels;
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

// Serve static frontend from /public
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/channels
app.get('/api/channels', (req, res) => {
  const includeAll = req.query.all === '1' || req.query.all === 'true';
  const only247 = req.query.only247 === '1' || req.query.only247 === 'true';
  const groupFilter = typeof req.query.group === 'string' ? req.query.group.trim() : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  let list = channels;
  if (!includeAll) {
    list = list.filter((ch) =>
      ch.sources.some((s) => s.status === 'ok' || s.status === 'stale')
    );
  }
  if (only247) {
    list = list.filter((ch) => Boolean(ch.is247));
  }
  if (groupFilter && groupFilter !== 'Todos') {
    list = list.filter((ch) => ch.group === groupFilter);
  }
  if (q) {
    list = list.filter((ch) => channelMatchesQuery(ch, q));
  }

  // Compute unique ordered categories from the base filtered availability list
  const available = includeAll
    ? channels
    : channels.filter((ch) =>
        ch.sources.some((s) => s.status === 'ok' || s.status === 'stale')
      );
  const groupCounts = new Map();
  let count247 = 0;
  for (const ch of available) {
    if (ch.is247) count247++;
    const g = ch.group || 'General';
    groupCounts.set(g, (groupCounts.get(g) || 0) + 1);
  }
  const catOrder = new Map(CATEGORY_ORDER.map((c, i) => [c, i]));
  const categories = Array.from(groupCounts.keys()).sort((a, b) => {
    const ia = catOrder.has(a) ? catOrder.get(a) : 999;
    const ib = catOrder.has(b) ? catOrder.get(b) : 999;
    if (ia !== ib) return ia - ib;
    return a.localeCompare(b, 'es');
  });

  const zappingIds = buildZappingLineup(channels).map((ch) => ch.id);

  const maskedList = list.map((ch) => ({
    ...ch,
    sources: ch.sources.map((s) => ({
      ...s,
      url: obfuscateUrl(s.url)
    }))
  }));

  res.json({
    total: maskedList.length,
    categories,
    categoryCounts: Object.fromEntries(groupCounts),
    count247,
    zappingIds,
    checking: checkState.checking,
    channels: maskedList
  });
});

// GET /api/health
app.get('/api/health', (_req, res) => {
  res.json(summarizeCatalog(channels, checkState));
});

// POST /api/recheck/:id
app.post('/api/recheck/:id', async (req, res) => {
  const channel = indexes.channelById.get(req.params.id);
  if (!channel) {
    return res.status(404).json({ error: 'Canal no encontrado' });
  }
  await checkChannelSources(channel);
  await saveCatalogFile(CATALOG_PATH, channels).catch(() => {});
  res.json({ channel });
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
        const proxyPrefix = sid
          ? `/proxy?sid=${encodeURIComponent(sid)}&url=`
          : `/proxy?url=`;
        const rewritten = rewriteM3u8Playlist(text, finalUrl, proxyPrefix);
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
