import net from 'node:net';
import { resolvePlutoStreamInfo } from './pluto.js';

const PLUTO_TAKEDOWN_SLATE_RE = /ptv_takedownslates|takedownslate|slate_loop/i;

export function isPlutoTakedownSlate(text) {
  return typeof text === 'string' && PLUTO_TAKEDOWN_SLATE_RE.test(text);
}

export const DEFAULT_CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export const HEALTH_TIMEOUT_MS = 6000;
export const MAX_REDIRECTS = 3;
export const GLOBAL_CONCURRENCY = 15;
export const STALE_RECHECK_DELAY_MS = 2000;

const STATUS_RANK = {
  ok: 0,
  stale: 1,
  unknown: 2,
  geo: 3,
  timeout: 4,
  dead: 5
};

function isPrivateIp(ip) {
  const clean = ip.replace(/^\[|\]$/g, '').toLowerCase();
  if (net.isIPv4(clean)) {
    const parts = clean.split('.').map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    return false;
  }
  if (net.isIPv6(clean)) {
    if (clean === '::1' || clean === '::') return true;
    if (clean.startsWith('::ffff:')) {
      return isPrivateIp(clean.slice(7));
    }
    if (clean.startsWith('fe80:') || clean.startsWith('fc') || clean.startsWith('fd')) {
      return true;
    }
    return false;
  }
  return false;
}

export function isSafePublicUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  const host = parsed.hostname.toLowerCase();
  if (!host) return false;
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return false;
  }
  if (net.isIP(host.replace(/^\[|\]$/g, ''))) {
    if (isPrivateIp(host)) return false;
  }
  return true;
}

export function buildSourceHeaders(source = {}) {
  const headers = {
    'User-Agent': source.userAgent || DEFAULT_CHROME_UA,
    Accept: '*/*'
  };
  if (source.referrer) {
    headers['Referer'] = source.referrer;
    try {
      headers['Origin'] = new URL(source.referrer).origin;
    } catch {
      // ignore invalid referrer origin
    }
  }
  return headers;
}

export async function fetchWithRedirects(
  url,
  headers,
  { timeoutMs = HEALTH_TIMEOUT_MS, maxRedirects = MAX_REDIRECTS, signal: externalSignal } = {}
) {
  let currentUrl = url;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (!isSafePublicUrl(currentUrl)) {
      throw new Error(`Unsafe or invalid URL: ${currentUrl}`);
    }
    const timeoutSignal = AbortSignal.timeout(timeoutMs);
    const signal = externalSignal
      ? AbortSignal.any([timeoutSignal, externalSignal])
      : timeoutSignal;

    const res = await fetch(currentUrl, {
      method: 'GET',
      headers,
      redirect: 'manual',
      signal
    });

    if ([301, 302, 303, 307, 308].includes(res.status)) {
      try {
        await res.body?.cancel();
      } catch {
        // ignore cancel error
      }
      if (hop === maxRedirects) {
        throw new Error('Too many redirects');
      }
      const location = res.headers.get('location');
      if (!location) {
        throw new Error('Redirect without Location header');
      }
      currentUrl = new URL(location, currentUrl).toString();
      continue;
    }

    return { res, finalUrl: currentUrl };
  }
  throw new Error('Too many redirects');
}

export function extractFirstVariantUri(masterText, baseUrl) {
  const lines = masterText.split(/\r?\n/);
  let fallbackUri = null;
  let sawAnyVariant = false;
  let sawPlayableVariant = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('#EXT-X-STREAM-INF')) {
      const isHevcOnly = /CODECS="[^"]*(hvc1|hev1)[^"]*"/i.test(line) && !/avc1/i.test(line);
      for (let j = i + 1; j < lines.length; j++) {
        const next = lines[j].trim();
        if (!next || next.startsWith('#')) continue;
        sawAnyVariant = true;
        const resolved = new URL(next, baseUrl).toString();
        if (!isHevcOnly) {
          sawPlayableVariant = true;
          return resolved;
        }
        if (!fallbackUri) fallbackUri = resolved;
        break;
      }
    }
  }
  if (sawAnyVariant && !sawPlayableVariant) return null;
  return fallbackUri;
}

export function parseMediaPlaylistInfo(playlistText, baseUrl) {
  const lines = playlistText.split(/\r?\n/);
  let mediaSequence = null;
  let targetDurationSec = null;
  let lastProgramDateTimeMs = null;
  let firstSegmentUri = null;
  let lastSegmentUri = null;
  let mapUri = null;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith('#EXT-X-MEDIA-SEQUENCE:')) {
      const val = parseInt(line.split(':')[1], 10);
      if (Number.isFinite(val)) mediaSequence = val;
      continue;
    }

    if (line.startsWith('#EXT-X-TARGETDURATION:')) {
      const val = parseInt(line.split(':')[1], 10);
      if (Number.isFinite(val) && val > 0) targetDurationSec = val;
      continue;
    }

    if (line.startsWith('#EXT-X-PROGRAM-DATE-TIME:')) {
      const ts = Date.parse(line.slice('#EXT-X-PROGRAM-DATE-TIME:'.length).trim());
      if (Number.isFinite(ts)) lastProgramDateTimeMs = ts;
      continue;
    }

    if (line.startsWith('#EXT-X-MAP:')) {
      const m = line.match(/URI="([^"]+)"/i);
      if (m) {
        try {
          mapUri = new URL(m[1], baseUrl).toString();
        } catch {
          // ignore
        }
      }
      continue;
    }

    if (line.startsWith('#')) continue;

    try {
      const resolved = new URL(line, baseUrl).toString();
      if (!firstSegmentUri) firstSegmentUri = resolved;
      lastSegmentUri = resolved;
    } catch {
      // ignore invalid line
    }
  }

  return {
    mediaSequence,
    targetDurationSec,
    lastProgramDateTimeMs,
    firstSegmentUri: firstSegmentUri || mapUri,
    lastSegmentUri: lastSegmentUri || mapUri
  };
}

function classifyHttpError(status) {
  if (status === 403 || status === 451) return 'geo';
  return 'dead';
}

async function probeFirstBytes(url, headers, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('Segment probe timeout')), timeoutMs);
  try {
    const { res } = await fetchWithRedirects(url, headers, {
      timeoutMs,
      signal: controller.signal
    });
    if (res.status === 403 || res.status === 451) {
      await res.body?.cancel().catch(() => {});
      return 'geo';
    }
    if (!res.ok) {
      await res.body?.cancel().catch(() => {});
      return 'dead';
    }
    const contentLen = parseInt(res.headers.get('content-length') || '', 10);
    if (Number.isFinite(contentLen) && contentLen > 0 && contentLen <= 376) {
      await res.body?.cancel().catch(() => {});
      return 'dead';
    }
    if (!res.body) return 'ok';
    const reader = res.body.getReader();
    let totalBytes = 0;
    try {
      while (totalBytes < 377) {
        const { value, done } = await reader.read();
        if (value) totalBytes += value.length;
        if (done) break;
      }
    } finally {
      await reader.cancel().catch(() => {});
    }
    return totalBytes >= 377 ? 'ok' : 'dead';
  } catch (err) {
    if (
      err?.name === 'TimeoutError' ||
      err?.name === 'AbortError' ||
      /timeout|aborted/i.test(err?.message || '')
    ) {
      return 'timeout';
    }
    return 'dead';
  } finally {
    clearTimeout(timer);
  }
}

export async function checkSourceOnce(source, options = {}) {
  const timeoutMs = options.timeoutMs ?? HEALTH_TIMEOUT_MS;
  const staleDelayMs = options.staleDelayMs ?? STALE_RECHECK_DELAY_MS;
  const headers = buildSourceHeaders(source);
  const start = Date.now();

  if (typeof source?.url === 'string' && source.url.startsWith('/api/nuvia-stream/')) {
    const cleanId = source.url.replace('/api/nuvia-stream/', '').replace(/\.m3u8$/i, '');
    try {
      const r = await fetch(`https://nuvia.jns.lol/api/channels/${cleanId}/stream`, {
        headers: { 'User-Agent': DEFAULT_CHROME_UA, Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!r.ok) {
        return { status: 'dead', latency: Date.now() - start };
      }
      const d = await r.json();
      if (!d.playUrl) {
        return { status: 'dead', latency: Date.now() - start };
      }
      const playUrl = d.playUrl.startsWith('http') ? d.playUrl : `https://nuvia.jns.lol${d.playUrl}`;
      const probeRes = await fetch(playUrl, {
        headers: { 'User-Agent': DEFAULT_CHROME_UA },
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (probeRes.status !== 200) {
        await probeRes.body?.cancel().catch(() => {});
        return { status: 'dead', latency: Date.now() - start };
      }
      const manifestText = await probeRes.text();
      if (d.type === 'dash') {
        if (!manifestText.includes('<MPD')) {
          return { status: 'dead', latency: Date.now() - start };
        }
        const repMatch = manifestText.match(/<Representation[^>]*id="([^"]+)"/);
        const initMatch = manifestText.match(/initialization="([^"]+)"/);
        if (repMatch && initMatch) {
          const initUrl = new URL(
            initMatch[1].replace(/\$RepresentationID\$/g, repMatch[1]),
            playUrl
          ).toString();
          const initRes = await fetch(initUrl, {
            headers: { 'User-Agent': DEFAULT_CHROME_UA },
            signal: AbortSignal.timeout(timeoutMs)
          });
          await initRes.body?.cancel().catch(() => {});
          if (initRes.status !== 200) {
            return { status: 'dead', latency: Date.now() - start };
          }
        }
        return { status: 'ok', latency: Date.now() - start, hasAbr: true };
      }

      if (!manifestText.includes('#EXTM3U')) {
        return { status: 'dead', latency: Date.now() - start };
      }
      let mediaUrl = playUrl;
      let mediaText = manifestText;
      if (manifestText.includes('#EXT-X-STREAM-INF')) {
        const variantUrl = extractFirstVariantUri(manifestText, playUrl);
        if (!variantUrl) {
          return { status: 'dead', latency: Date.now() - start, hasAbr: true };
        }
        const varRes = await fetch(variantUrl, {
          headers: { 'User-Agent': DEFAULT_CHROME_UA },
          signal: AbortSignal.timeout(timeoutMs)
        });
        if (varRes.status !== 200) {
          await varRes.body?.cancel().catch(() => {});
          return { status: 'dead', latency: Date.now() - start, hasAbr: true };
        }
        mediaUrl = varRes.url || variantUrl;
        mediaText = await varRes.text();
      }
      const info = parseMediaPlaylistInfo(mediaText, mediaUrl);
      const probeSeg = info.lastSegmentUri || info.firstSegmentUri;
      if (!probeSeg) {
        return { status: 'dead', latency: Date.now() - start, hasAbr: true };
      }
      const segStatus = await probeFirstBytes(probeSeg, { 'User-Agent': DEFAULT_CHROME_UA }, timeoutMs);
      return { status: segStatus, latency: Date.now() - start, hasAbr: true };
    } catch (err) {
      const isTimeout =
        err?.name === 'TimeoutError' ||
        err?.name === 'AbortError' ||
        /timeout|aborted/i.test(err?.message || '');
      return { status: isTimeout ? 'timeout' : 'dead', latency: Date.now() - start, hasAbr: false };
    }
  }

  if (typeof source?.url === 'string' && /^yt(live)?:\/\//i.test(source.url)) {
    return { status: 'dead', latency: 0 };
  }

  if (typeof source?.url === 'string' && source.url.startsWith('/api/pluto-stream/')) {
    const cleanId = source.url.replace('/api/pluto-stream/', '').replace(/\.m3u8$/i, '');
    try {
      const info = await resolvePlutoStreamInfo(cleanId);
      const manifestRes = await fetch(info.streamUrl, {
        headers: info.headers,
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!manifestRes.ok) {
        await manifestRes.body?.cancel().catch(() => {});
        return { status: 'dead', latency: Date.now() - start };
      }
      const manifestUrl = manifestRes.url || info.streamUrl;
      const manifestText = await manifestRes.text();
      if (!manifestText.includes('#EXTM3U') || PLUTO_TAKEDOWN_SLATE_RE.test(manifestText)) {
        return { status: 'dead', latency: Date.now() - start };
      }
      let mediaUrl = manifestUrl;
      let mediaText = manifestText;
      let hasAbr = false;
      if (manifestText.includes('#EXT-X-STREAM-INF')) {
        hasAbr = true;
        const variantUrl = extractFirstVariantUri(manifestText, manifestUrl);
        if (!variantUrl) {
          return { status: 'dead', latency: Date.now() - start, hasAbr };
        }
        const varRes = await fetch(variantUrl, {
          headers: info.headers,
          signal: AbortSignal.timeout(timeoutMs)
        });
        if (!varRes.ok) {
          await varRes.body?.cancel().catch(() => {});
          return { status: 'dead', latency: Date.now() - start, hasAbr };
        }
        mediaUrl = varRes.url || variantUrl;
        mediaText = await varRes.text();
        if (!mediaText.includes('#EXTM3U') || PLUTO_TAKEDOWN_SLATE_RE.test(mediaText)) {
          return { status: 'dead', latency: Date.now() - start, hasAbr };
        }
      }
      const parsed = parseMediaPlaylistInfo(mediaText, mediaUrl);
      const probeSeg = parsed.lastSegmentUri || parsed.firstSegmentUri;
      if (!probeSeg) {
        return { status: 'dead', latency: Date.now() - start, hasAbr };
      }
      const segStatus = await probeFirstBytes(probeSeg, { 'User-Agent': DEFAULT_CHROME_UA }, timeoutMs);
      return { status: segStatus, latency: Date.now() - start, hasAbr };
    } catch (err) {
      const isTimeout =
        err?.name === 'TimeoutError' ||
        err?.name === 'AbortError' ||
        /timeout|aborted/i.test(err?.message || '');
      return { status: isTimeout ? 'timeout' : 'dead', latency: Date.now() - start, hasAbr: false };
    }
  }

  try {
    const { res, finalUrl } = await fetchWithRedirects(source.url, headers, { timeoutMs });
    if (res.status !== 200) {
      const st = classifyHttpError(res.status);
      await res.body?.cancel().catch(() => {});
      return { status: st, latency: Date.now() - start };
    }

    const bodyText = await res.text();
    if (!bodyText.includes('#EXTM3U') || PLUTO_TAKEDOWN_SLATE_RE.test(bodyText)) {
      return { status: 'dead', latency: Date.now() - start };
    }

    let mediaUrl = finalUrl;
    let mediaText = bodyText;
    let hasAbr = false;

    if (bodyText.includes('#EXT-X-STREAM-INF')) {
      hasAbr = true;
      const variantUrl = extractFirstVariantUri(bodyText, finalUrl);
      if (!variantUrl) {
        return { status: 'dead', latency: Date.now() - start, hasAbr };
      }
      const variantRes = await fetchWithRedirects(variantUrl, headers, { timeoutMs });
      if (variantRes.res.status !== 200) {
        const st = classifyHttpError(variantRes.res.status);
        await variantRes.res.body?.cancel().catch(() => {});
        return { status: st, latency: Date.now() - start, hasAbr };
      }
      mediaUrl = variantRes.finalUrl;
      mediaText = await variantRes.res.text();
      if (!mediaText.includes('#EXTM3U') || PLUTO_TAKEDOWN_SLATE_RE.test(mediaText)) {
        return { status: 'dead', latency: Date.now() - start, hasAbr };
      }
    }

    const info1 = parseMediaPlaylistInfo(mediaText, mediaUrl);
    const probeSeg = info1.lastSegmentUri || info1.firstSegmentUri;
    if (!probeSeg) {
      return { status: 'dead', latency: Date.now() - start, hasAbr };
    }

    const segStatus = await probeFirstBytes(probeSeg, headers, timeoutMs);
    const latency = Date.now() - start;
    if (segStatus !== 'ok') {
      return { status: segStatus, latency, hasAbr };
    }

    // Fresh #EXT-X-PROGRAM-DATE-TIME within 90s confirms an active live edge immediately
    if (
      info1.lastProgramDateTimeMs !== null &&
      Math.abs(Date.now() - info1.lastProgramDateTimeMs) <= 90_000
    ) {
      return { status: 'ok', latency, hasAbr };
    }

    // Wait beyond the stream's segment duration (up to 7.5s) before calling a playlist stale
    if (staleDelayMs > 0) {
      const effectiveDelay = info1.targetDurationSec
        ? Math.min(Math.max(info1.targetDurationSec * 1000 + 800, staleDelayMs), 7500)
        : staleDelayMs;
      await new Promise((r) => setTimeout(r, effectiveDelay));
      try {
        const { res: res2, finalUrl: finalUrl2 } = await fetchWithRedirects(mediaUrl, headers, {
          timeoutMs
        });
        if (res2.status === 200) {
          const text2 = await res2.text();
          const info2 = parseMediaPlaylistInfo(text2, finalUrl2);
          const seqUnchanged =
            info1.mediaSequence !== null &&
            info2.mediaSequence !== null &&
            info1.mediaSequence === info2.mediaSequence;
          const uriUnchanged =
            info1.lastSegmentUri &&
            info2.lastSegmentUri &&
            info1.lastSegmentUri === info2.lastSegmentUri;
          if (
            (info1.mediaSequence !== null && info2.mediaSequence !== null
              ? seqUnchanged && uriUnchanged
              : uriUnchanged)
          ) {
            return { status: 'stale', latency, hasAbr };
          }
        } else {
          await res2.body?.cancel().catch(() => {});
        }
      } catch {
        // Keep 'ok' if initial segment succeeded and re-poll flaked transiently
      }
    }

    return { status: 'ok', latency, hasAbr };
  } catch (err) {
    const latency = Date.now() - start;
    if (
      err?.name === 'TimeoutError' ||
      err?.name === 'AbortError' ||
      /timeout|aborted/i.test(err?.message || '')
    ) {
      return { status: 'timeout', latency, hasAbr: false };
    }
    return { status: 'dead', latency, hasAbr: false };
  }
}

export async function checkSource(source, options = {}) {
  const maxRetries = options.retries ?? 1;
  let result = await checkSourceOnce(source, options);
  let attempt = 0;
  while ((result.status === 'dead' || result.status === 'timeout') && attempt < maxRetries) {
    attempt++;
    await new Promise((r) => setTimeout(r, 200));
    result = await checkSourceOnce(source, options);
  }
  return {
    ...source,
    status: result.status,
    latency: result.latency,
    hasAbr: Boolean(result.hasAbr),
    lastChecked: new Date().toISOString()
  };
}

export function isDirectHttpsSource(src) {
  return (
    typeof src?.url === 'string' &&
    (/^https:\/\//i.test(src.url) ||
      src.url.startsWith('/api/nuvia-stream/') ||
      src.url.startsWith('/api/pluto-stream/')) &&
    !src.userAgent &&
    !src.referrer
  );
}

export function sortChannelSources(sources) {
  return [...sources].sort((a, b) => {
    const ra = STATUS_RANK[a.status] ?? 99;
    const rb = STATUS_RANK[b.status] ?? 99;
    if (ra !== rb) return ra - rb;

    const la = typeof a.latency === 'number' ? a.latency : Number.POSITIVE_INFINITY;
    const lb = typeof b.latency === 'number' ? b.latency : Number.POSITIVE_INFINITY;
    // Prefer direct HTTPS / Nuvia CDN sources over HTTP/proxied ones
    if (
      (a.status === 'ok' || a.status === 'stale' || a.status === 'geo') &&
      (b.status === 'ok' || b.status === 'stale' || b.status === 'geo')
    ) {
      const aDirect = isDirectHttpsSource(a) ? 1 : 0;
      const bDirect = isDirectHttpsSource(b) ? 1 : 0;
      if (aDirect !== bDirect) {
        return bDirect - aDirect;
      }
      const aNuvia = typeof a.url === 'string' && a.url.startsWith('/api/nuvia-stream/') ? 1 : 0;
      const bNuvia = typeof b.url === 'string' && b.url.startsWith('/api/nuvia-stream/') ? 1 : 0;
      if (aNuvia !== bNuvia) {
        return bNuvia - aNuvia;
      }
      if (Math.abs(la - lb) <= 180) {
        const abrDiff = (b.hasAbr ? 1 : 0) - (a.hasAbr ? 1 : 0);
        if (abrDiff !== 0) return abrDiff;
      }
    }
    return la - lb;
  });
}

export async function runWithConcurrency(items, worker, concurrency = GLOBAL_CONCURRENCY) {
  const results = new Array(items.length);
  let cursor = 0;

  async function runWorker() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const count = Math.min(concurrency, items.length);
  await Promise.all(Array.from({ length: count }, () => runWorker()));
  return results;
}

export async function checkChannelSources(channel, options = {}) {
  const updatedSources = await runWithConcurrency(
    channel.sources,
    (src) => checkSource(src, options),
    options.concurrency ?? GLOBAL_CONCURRENCY
  );
  channel.sources = sortChannelSources(updatedSources);
  return channel;
}

/**
 * Rewrites M3U8 playlist URIs (variants, segments, #EXT-X-KEY, #EXT-X-MAP, #EXT-X-MEDIA).
 * When proxySegments is false, sub-playlists still route via /proxy (tiny KB),
 * while https:// media segments/keys stay direct so video traffic bypasses the server.
 */
export function rewriteM3u8Playlist(
  playlistText,
  baseUrl,
  proxyPrefix = '/proxy?url=',
  { proxySegments = true } = {}
) {
  const lines = playlistText.split(/\r?\n/);
  const isMaster = lines.some((l) => l.trim().startsWith('#EXT-X-STREAM-INF'));

  const resolveUri = (rawUri, forceProxy) => {
    try {
      const abs = new URL(rawUri, baseUrl).toString();
      if (!forceProxy && !proxySegments && /^https:\/\//i.test(abs)) {
        return abs;
      }
      return `${proxyPrefix}${encodeURIComponent(abs)}`;
    } catch {
      return rawUri;
    }
  };

  return lines
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;
      if (trimmed.startsWith('#')) {
        // #EXT-X-MEDIA carries sub-playlists; keys/maps are media fetches
        const isMediaTag = trimmed.startsWith('#EXT-X-MEDIA');
        return line.replace(/URI="([^"]+)"/g, (_, uri) => `URI="${resolveUri(uri, isMediaTag)}"`);
      }
      return resolveUri(trimmed, isMaster);
    })
    .join('\n');
}
