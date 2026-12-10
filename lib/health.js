import net from 'node:net';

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
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('#EXT-X-STREAM-INF')) {
      for (let j = i + 1; j < lines.length; j++) {
        const next = lines[j].trim();
        if (!next || next.startsWith('#')) continue;
        return new URL(next, baseUrl).toString();
      }
    }
  }
  return null;
}

export function parseMediaPlaylistInfo(playlistText, baseUrl) {
  const lines = playlistText.split(/\r?\n/);
  let mediaSequence = null;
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
    if (!res.body) return 'ok';
    const reader = res.body.getReader();
    const { value, done } = await reader.read();
    await reader.cancel().catch(() => {});
    if (done && (!value || value.length === 0)) {
      return 'dead';
    }
    return value && value.length > 0 ? 'ok' : 'dead';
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

  try {
    const { res, finalUrl } = await fetchWithRedirects(source.url, headers, { timeoutMs });
    if (res.status !== 200) {
      const st = classifyHttpError(res.status);
      await res.body?.cancel().catch(() => {});
      return { status: st, latency: Date.now() - start };
    }

    const bodyText = await res.text();
    if (!bodyText.includes('#EXTM3U')) {
      return { status: 'dead', latency: Date.now() - start };
    }

    let mediaUrl = finalUrl;
    let mediaText = bodyText;

    if (bodyText.includes('#EXT-X-STREAM-INF')) {
      const variantUrl = extractFirstVariantUri(bodyText, finalUrl);
      if (!variantUrl) {
        return { status: 'dead', latency: Date.now() - start };
      }
      const variantRes = await fetchWithRedirects(variantUrl, headers, { timeoutMs });
      if (variantRes.res.status !== 200) {
        const st = classifyHttpError(variantRes.res.status);
        await variantRes.res.body?.cancel().catch(() => {});
        return { status: st, latency: Date.now() - start };
      }
      mediaUrl = variantRes.finalUrl;
      mediaText = await variantRes.res.text();
      if (!mediaText.includes('#EXTM3U')) {
        return { status: 'dead', latency: Date.now() - start };
      }
    }

    const info1 = parseMediaPlaylistInfo(mediaText, mediaUrl);
    if (!info1.firstSegmentUri) {
      return { status: 'dead', latency: Date.now() - start };
    }

    const segStatus = await probeFirstBytes(info1.firstSegmentUri, headers, timeoutMs);
    const latency = Date.now() - start;
    if (segStatus !== 'ok') {
      return { status: segStatus, latency };
    }

    // Re-check media playlist ~2s later to detect frozen/stale playlists
    if (staleDelayMs > 0) {
      await new Promise((r) => setTimeout(r, staleDelayMs));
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
            return { status: 'stale', latency };
          }
        } else {
          await res2.body?.cancel().catch(() => {});
        }
      } catch {
        // Keep 'ok' if initial segment succeeded and 2s re-poll flaked transiently
      }
    }

    return { status: 'ok', latency };
  } catch (err) {
    const latency = Date.now() - start;
    if (
      err?.name === 'TimeoutError' ||
      err?.name === 'AbortError' ||
      /timeout|aborted/i.test(err?.message || '')
    ) {
      return { status: 'timeout', latency };
    }
    return { status: 'dead', latency };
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
    lastChecked: new Date().toISOString()
  };
}

export function sortChannelSources(sources) {
  return [...sources].sort((a, b) => {
    const ra = STATUS_RANK[a.status] ?? 99;
    const rb = STATUS_RANK[b.status] ?? 99;
    if (ra !== rb) return ra - rb;
    const la = typeof a.latency === 'number' ? a.latency : Number.POSITIVE_INFINITY;
    const lb = typeof b.latency === 'number' ? b.latency : Number.POSITIVE_INFINITY;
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
 * Rewrites M3U8 playlist URIs (variants, segments, #EXT-X-KEY, #EXT-X-MAP, #EXT-X-MEDIA)
 * so all downstream fetches route through /proxy.
 */
export function rewriteM3u8Playlist(playlistText, baseUrl, proxyPrefix = '/proxy?url=') {
  const lines = playlistText.split(/\r?\n/);
  const makeProxied = (rawUri) => {
    try {
      const abs = new URL(rawUri, baseUrl).toString();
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
        // Rewrite URI="..." attributes inside tags like #EXT-X-KEY, #EXT-X-MAP, #EXT-X-MEDIA, #EXT-X-I-FRAME-STREAM-INF
        return line.replace(/URI="([^"]+)"/g, (_, uri) => `URI="${makeProxied(uri)}"`);
      }
      return makeProxied(trimmed);
    })
    .join('\n');
}
