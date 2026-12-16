import crypto from 'node:crypto';
import { DEFAULT_CHROME_UA } from './health.js';

const PLUTO_CLIENT_ID = '11111111-2222-4333-8444-555555555555';
const PLUTO_AR_IP = '181.46.0.1';
const SESSION_TTL_MS = 20 * 60 * 1000;

let cachedSession = null;
let pendingBoot = null;

export async function getPlutoSession(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedSession && cachedSession.expiresAtMs > now) {
    return cachedSession;
  }
  if (pendingBoot) {
    return pendingBoot;
  }

  pendingBoot = (async () => {
    try {
      const sid = crypto.randomUUID();
      const bootUrl =
        `https://boot.pluto.tv/v4/start?appName=web&appVersion=8.0.0&deviceVersion=120.0.0` +
        `&deviceModel=web&deviceMake=Chrome&deviceType=web&clientID=${PLUTO_CLIENT_ID}` +
        `&clientModelNumber=1.0.0&sid=${sid}`;
      const res = await fetch(bootUrl, {
        headers: {
          'User-Agent': DEFAULT_CHROME_UA,
          'X-Forwarded-For': PLUTO_AR_IP,
          Accept: 'application/json'
        },
        signal: AbortSignal.timeout(9000)
      });
      if (!res.ok) {
        throw new Error(`Pluto boot v4 respondió HTTP ${res.status}`);
      }
      const data = await res.json();
      const sessionToken = data?.sessionToken;
      const channelsBase = data?.servers?.channels || 'https://service-channels.clusters.pluto.tv';
      const stitcherBase =
        data?.servers?.stitcher || 'https://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv';

      if (!sessionToken) {
        throw new Error('Pluto boot v4 no devolvió sessionToken');
      }

      cachedSession = {
        sessionToken,
        channelsBase: String(channelsBase).replace(/\/+$/, ''),
        stitcherBase: String(stitcherBase).replace(/\/+$/, ''),
        expiresAtMs: Date.now() + SESSION_TTL_MS
      };
      return cachedSession;
    } finally {
      pendingBoot = null;
    }
  })();

  return pendingBoot;
}

export async function resolvePlutoStreamInfo(channelId, { forceRefresh = false } = {}) {
  const cleanId = String(channelId || '').replace(/\.m3u8$/i, '').trim();
  if (!/^[a-f0-9]{12,64}$/i.test(cleanId)) {
    throw new Error('Identificador de canal Pluto inválido');
  }

  const session = await getPlutoSession(forceRefresh);
  const url = new URL(`${session.stitcherBase}/v2/stitch/hls/channel/${cleanId}/master.m3u8`);
  url.searchParams.set('jwt', session.sessionToken);
  url.searchParams.set('masterJWTPassthrough', 'true');
  url.searchParams.set('appName', 'web');
  url.searchParams.set('appVersion', '8.0.0');
  url.searchParams.set('deviceType', 'web');
  url.searchParams.set('deviceMake', 'Chrome');
  url.searchParams.set('deviceModel', 'web');
  url.searchParams.set('deviceVersion', '120.0.0');

  return {
    channelId: cleanId,
    streamUrl: url.toString(),
    headers: {
      'User-Agent': DEFAULT_CHROME_UA,
      'X-Forwarded-For': PLUTO_AR_IP
    }
  };
}

function pickPlutoLogo(ch) {
  if (Array.isArray(ch?.images)) {
    const priority = ['colorLogoPNG', 'logo', 'colorLogoSVG', 'solidLogoPNG', 'featuredImage', 'hero'];
    for (const type of priority) {
      const hit = ch.images.find((img) => img?.type === type && typeof img.url === 'string' && img.url);
      if (hit) return hit.url;
    }
    const anyImg = ch.images.find((img) => typeof img?.url === 'string' && img.url);
    if (anyImg) return anyImg.url;
  }
  return (
    ch?.colorLogoPNG?.path ||
    ch?.featuredImage?.path ||
    ch?.logo?.path ||
    ch?.solidLogoPNG?.path ||
    ''
  );
}

export async function fetchPlutoArChannels(sourceMeta = {}) {
  const session = await getPlutoSession();
  const baseHeaders = {
    'User-Agent': DEFAULT_CHROME_UA,
    Authorization: `Bearer ${session.sessionToken}`,
    'X-Forwarded-For': PLUTO_AR_IP,
    Accept: 'application/json'
  };

  const categoryNameById = new Map();
  try {
    const catRes = await fetch(`${session.channelsBase}/v2/guide/categories`, {
      headers: baseHeaders,
      signal: AbortSignal.timeout(9000)
    });
    if (catRes.ok) {
      const catJson = await catRes.json();
      for (const cat of Array.isArray(catJson?.data) ? catJson.data : []) {
        if (cat?.id && cat?.name) {
          categoryNameById.set(String(cat.id), String(cat.name));
        }
      }
    }
  } catch {
    // non-fatal category lookup
  }

  const limit = 250;
  let offset = 0;
  let totalCount = Infinity;
  const allRaw = [];

  while (offset < totalCount && offset < 600) {
    const res = await fetch(`${session.channelsBase}/v2/guide/channels?offset=${offset}&limit=${limit}`, {
      headers: baseHeaders,
      signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) {
      throw new Error(`Pluto guide channels respondió HTTP ${res.status}`);
    }
    const json = await res.json();
    const batch = Array.isArray(json?.data) ? json.data : [];
    totalCount = Number.isFinite(json?.meta?.totalCount) ? json.meta.totalCount : batch.length;
    allRaw.push(...batch);
    if (batch.length < limit) break;
    offset += batch.length;
  }

  const entries = [];
  const plutoEpg = {};
  const idToTvgId = new Map();

  for (const ch of allRaw) {
    const id = String(ch?.id || ch?._id || '').trim();
    const cleanName = String(ch?.name || '').trim();
    if (!id || !cleanName) continue;

    const tvgId = `pluto.${String(ch.slug || id || cleanName).toLowerCase()}.ar`;
    idToTvgId.set(id, tvgId);
    const logo = pickPlutoLogo(ch);
    const catId = Array.isArray(ch.categoryIDs) && ch.categoryIDs.length > 0 ? String(ch.categoryIDs[0]) : '';
    const resolvedCategory = categoryNameById.get(catId) || ch.category || 'Entretenimiento';

    entries.push({
      tvgId,
      tvgLogo: logo,
      tvgCountry: 'AR',
      group: resolvedCategory,
      server: 'Pluto TV Live',
      userAgent: '',
      referrer: '',
      rawName: cleanName,
      name: cleanName,
      quality: '',
      flags: [],
      url: `/api/pluto-stream/${id}.m3u8`,
      sourceName: sourceMeta.name || 'Pluto TV Argentina',
      sourceUrl: sourceMeta.url || 'https://boot.pluto.tv/v4/start?coditv_region=ar'
    });
  }

  const allIds = Array.from(idToTvgId.keys());
  const startIso = new Date(Date.now() - 30 * 60 * 1000).toISOString();
  const batches = [];
  for (let i = 0; i < allIds.length; i += 80) {
    batches.push(allIds.slice(i, i + 80));
  }

  await Promise.all(
    batches.map(async (batchIds) => {
      try {
        const tlUrl =
          `${session.channelsBase}/v2/guide/timelines?start=${encodeURIComponent(startIso)}` +
          `&duration=240&channelIds=${encodeURIComponent(batchIds.join(','))}`;
        const tlRes = await fetch(tlUrl, {
          headers: baseHeaders,
          signal: AbortSignal.timeout(10000)
        });
        if (!tlRes.ok) return;
        const tlJson = await tlRes.json();
        for (const row of Array.isArray(tlJson?.data) ? tlJson.data : []) {
          const cid = String(row?.channelId || '');
          const tvgId = idToTvgId.get(cid);
          if (!tvgId || !Array.isArray(row?.timelines)) continue;
          const items = row.timelines
            .map((t) => ({
              title: String(t.title || '').trim(),
              desc: String(t.episode?.description || t.episode?.name || '').trim(),
              start: t.start ? Date.parse(t.start) : 0,
              stop: t.stop ? Date.parse(t.stop) : 0
            }))
            .filter((t) => t.title && t.start > 0 && t.stop > t.start);
          if (items.length > 0) {
            plutoEpg[tvgId] = items;
          }
        }
      } catch {
        // non-fatal batch error
      }
    })
  );

  return { entries, plutoEpg };
}
