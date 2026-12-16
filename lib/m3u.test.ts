import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseM3U,
  mergeChannels,
  buildBlocklistSet,
  channelMatchesQuery,
  extractIptvCatLinks,
  isDirectvChannel,
  is247Channel,
  buildZappingLineup,
  stripTagsAndCleanName,
  PRINCIPALES_GROUP
} from './m3u.js';

test('parseM3U handles commas inside user-agent and #EXTVLCOPT headers', () => {
  const sample = `#EXTM3U
#EXTINF:-1 tvg-id="AmericaTV.ar@SD" tvg-logo="https://img.test/am.png" user-agent="Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Mobile Safari/537.36" http-referrer="https://america.example.com/" group-title="General",América TV (720p) [Not 24/7]
https://cdn.example.com/america/index.m3u8
#EXTINF:-1 tvg-id="CronicaTV.ar",Crónica TV (1080p) [Geo-blocked]
#EXTVLCOPT:.http-referrer=https://cronica.example.com/
#EXTVLCOPT:http-user-agent=VLC/3.0.18
https://cdn.example.com/cronica/index.m3u8
`;

  const entries = parseM3U(sample);
  assert.equal(entries.length, 2);
  assert.equal(entries[0].name, 'América TV');
  assert.equal(entries[0].quality, '720p');
  assert.deepEqual(entries[0].flags, ['Not 24/7']);
  assert.match(entries[0].userAgent, /Chrome\/112\.0\.0\.0/);
  assert.equal(entries[0].referrer, 'https://america.example.com/');

  assert.equal(entries[1].name, 'Crónica TV');
  assert.equal(entries[1].quality, '1080p');
  assert.deepEqual(entries[1].flags, ['Geo-blocked']);
  assert.equal(entries[1].referrer, 'https://cronica.example.com/');
  assert.equal(entries[1].userAgent, 'VLC/3.0.18');
});

test('mergeChannels merges A24.ar@SD and A24.ar, respects exact alias table, and separates regional variants', () => {
  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="A24.ar@SD" group-title="News",A24 (1080p)
https://s1.example.com/a24.m3u8
#EXTINF:-1 tvg-id="A24.ar" group-title="News",A24 (720p)
https://s2.example.com/a24.m3u8
#EXTINF:-1 tvg-id="ElTrece.ar@SD" group-title="Entertainment",El Trece (1080p)
https://s1.example.com/13.m3u8
#EXTINF:-1 tvg-id="" tvg-country="AR",Canal 13
https://s2.example.com/13.m3u8
#EXTINF:-1 tvg-id="AmericaTV.ar",América TV (720p)
https://s1.example.com/america.m3u8
#EXTINF:-1 tvg-id="AmericaTucuman.ar",América Tucumán (720p)
https://s1.example.com/america-tuc.m3u8
#EXTINF:-1 tvg-id="Canal7.gt@SD",Canal 7 (720p)
https://gt.example.com/canal7.m3u8
#EXTINF:-1 tvg-id="TVPublica.ar",TV Pública (TVP) (1080p)
https://ar.example.com/tvp.m3u8
`);

  const channels = mergeChannels(entries);

  const a24 = channels.find((c) => c.name === 'A24');
  assert.ok(a24);
  assert.equal(a24.group, 'Noticias y Actualidad');
  assert.equal(a24.isPrincipal, true);
  assert.equal(a24.sources.length, 2);

  const elTrece = channels.find((c) => c.name === 'El Trece');
  assert.ok(elTrece);
  assert.equal(elTrece.group, PRINCIPALES_GROUP);
  assert.equal(elTrece.sources.length, 2);
  assert.equal(channelMatchesQuery(elTrece, '13'), true);

  const america = channels.find((c) => c.name === 'América TV');
  const americaTuc = channels.find((c) => c.name === 'América Tucumán');
  assert.ok(america);
  assert.ok(americaTuc);
  assert.notEqual(america.id, americaTuc.id);
  assert.equal(america.sources.length, 1);
  assert.equal(americaTuc.sources.length, 1);
  assert.equal(americaTuc.isPrincipal, false);

  const tvp = channels.find((c) => c.name === 'TV Pública');
  const canal7Gt = channels.find((c) => c.tvgId === 'canal7.gt');
  assert.ok(tvp);
  assert.ok(canal7Gt);
  assert.equal(tvp.sources.length, 1);
  assert.equal(canal7Gt.sources.length, 1);
});

test('mergeChannels excludes blocklist tvg-id entries', () => {
  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="BlockedChannel.ar@SD",Blocked Channel
https://bad.example.com/live.m3u8
#EXTINF:-1 tvg-id="Telefe.ar@SD",Telefe (1080p)
https://good.example.com/telefe.m3u8
`);
  const blocklist = buildBlocklistSet([{ channel: 'BlockedChannel.ar', reason: 'dmca' }]);
  const channels = mergeChannels(entries, blocklist);
  assert.equal(channels.length, 1);
  assert.equal(channels[0].name, 'Telefe');
});

test('extractIptvCatLinks extracts deduplicated m3u8 URLs from iptvcat HTML', () => {
  const html = `
    <span data-clipboard-text="https://list.iptvcat.net/my_list/s/abc123.m3u8">copy</span>
    <a href="https://list.iptvcat.net/my_list/s/abc123.m3u8">Download</a>
    <a href="https://list.iptvcat.net/my_list/s/def456.m3u8">Download</a>
  `;
  assert.deepEqual(extractIptvCatLinks(html), [
    'https://list.iptvcat.net/my_list/s/abc123.m3u8',
    'https://list.iptvcat.net/my_list/s/def456.m3u8'
  ]);
});

test('stripTagsAndCleanName cleans iptvcat duplicated titles and country prefixes', () => {
  assert.equal(stripTagsAndCleanName('5TV Corrientes,AR | 5TV Corrientes').cleanName, '5TV Corrientes');
  assert.equal(stripTagsAndCleanName('AR | Net TV,Net TV').cleanName, 'Net TV');
  assert.equal(stripTagsAndCleanName('AL Jazeera Arabic Live,AR:AL Jazeera Arabic Live').cleanName, 'AL Jazeera Arabic Live');
  assert.equal(stripTagsAndCleanName('LAT | ESPN 2 (720p)').cleanName, 'ESPN 2');
});

test('isDirectvChannel, expanded Principales, 24/7 tagging and buildZappingLineup work cleanly', () => {
  assert.equal(isDirectvChannel({ name: 'ESPN 2 Latin America Argentina', tvgId: 'espn2.us' }), true);
  assert.equal(isDirectvChannel({ name: 'HBO Latin America', tvgId: 'hbolatinamerica.us' }), true);
  assert.equal(isDirectvChannel({ name: 'Discovery Channel Indonesia', tvgId: 'discoverychannel.id' }), false);
  assert.equal(isDirectvChannel({ name: 'Warner TV', tvgId: 'warnertv.cz' }), false);

  assert.equal(is247Channel({ name: 'El Chavo TV', tvgId: 'elchavotv.mx' }), true);
  assert.equal(is247Channel({ name: 'Bob Esponja Pantalones Cuadrados', tvgId: 'bob.us' }), true);
  assert.equal(is247Channel({ name: 'Bob Esponja', tvgId: 'bobesponja.de' }), false);

  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="AbcLocal.ar" group-title="General",ABTV Bariloche
https://s1.example.com/abtv.m3u8
#EXTINF:-1 tvg-id="HBOLatinAmerica.us" group-title="Movies",HBO Latin America (720p)
https://s1.example.com/hbo.m3u8
#EXTINF:-1 tvg-id="ElChavoTV.mx" group-title="Kids",El Chavo TV (1080p)
https://s1.example.com/chavo.m3u8
#EXTINF:-1 tvg-id="Telefe.ar" group-title="General",Telefe (1080p)
https://s1.example.com/telefe.m3u8
#EXTINF:-1 tvg-id="VevoLatino.us" group-title="Music",Vevo Latino (1080p)
https://s1.example.com/vevo.m3u8
`);
  const merged = mergeChannels(entries);
  assert.equal(merged[0].name, 'Telefe');

  const hbo = merged.find((c) => /HBO/i.test(c.name));
  const chavo = merged.find((c) => c.name === 'El Chavo TV');
  const vevo = merged.find((c) => c.name === 'Vevo Latino');
  const local = merged.find((c) => c.name === 'ABTV Bariloche');

  assert.equal(hbo.isPrincipal, true);
  assert.equal(hbo.group, 'Cine y Series Premium');
  assert.equal(chavo.isPrincipal, false);
  assert.equal(chavo.is247, true);
  assert.equal(vevo.is247, true);
  assert.equal(local.isPrincipal, false);

  // Mark all except local as live and check buildZappingLineup
  for (const ch of merged) {
    ch.sources[0].status = ch.name === 'ABTV Bariloche' ? 'dead' : 'ok';
  }
  const lineup = buildZappingLineup(merged);
  assert.ok(lineup.some((c) => c.name === 'Telefe'));
  assert.ok(lineup.some((c) => c.name === 'El Chavo TV'));
  assert.ok(lineup.some((c) => /HBO/i.test(c.name)));
  assert.ok(lineup.some((c) => c.name === 'Vevo Latino'));
  assert.equal(lineup.some((c) => c.name === 'ABTV Bariloche'), false);
});

test('parseM3U skips YouTube/MPD URLs and isCuratedLineupChannel keeps Argentine DirecTV + 24/7 channels', async () => {
  const { isCuratedLineupChannel } = await import('./m3u.js');
  const parsed = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="TodoNoticias.ar",TN
https://www.youtube.com/c/todonoticias/live
#EXTINF:-1 tvg-id="TodoNoticias.ar",TN YT
ytlive://todonoticias
#EXTINF:-1 tvg-id="TodoNoticias.ar",TN HLS
https://cdn.example.com/tn.m3u8
`);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].url, 'https://cdn.example.com/tn.m3u8');

  assert.equal(isCuratedLineupChannel({ isPrincipal: true, tvgId: '' }), true);
  assert.equal(isCuratedLineupChannel({ isDirectv: true, tvgId: 'espn.us' }), true);
  assert.equal(isCuratedLineupChannel({ is247: true, tvgId: '' }), true);
  assert.equal(isCuratedLineupChannel({ isPrincipal: false, isDirectv: false, is247: false, tvgId: 'canal2.ar' }), true);
  assert.equal(isCuratedLineupChannel({ isPrincipal: false, isDirectv: false, is247: false, tvgId: 'random.id' }), false);
});

test('mergeChannels merges ESPN Premium HD without tvg-id into espnpremium.ar', () => {
  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="espnpremium.ar" group-title="Sports",ESPN Premium
http://one.example.com/1.m3u8
#EXTINF:0 tvg-country="AR" group-title="Sport",ESPN Premium HD
http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/116.m3u8?checkedby:iptvcat.net
`);
  const merged = mergeChannels(entries);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].name, 'ESPN Premium');
  assert.equal(merged[0].sources.length, 2);
});

test('11-category lineup matching, E!/CM rules, and group overrides classify Argentine cable channels accurately', async () => {
  const { matchLineup66Slot } = await import('./m3u.js');

  assert.equal(matchLineup66Slot({ name: 'ESPN Argentina', tvgId: 'espnar' })?.rank, 30);
  assert.equal(matchLineup66Slot({ name: 'E!', tvgId: 'elatinamerica.us' })?.rank, 125);
  assert.equal(matchLineup66Slot({ name: 'CM (El Canal de la Música)', tvgId: 'cm.ar' })?.rank, 136);

  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="DiscoveryChannelLatinAmerica.us" group-title="Entertainment",Discovery Channel Latin America South
https://s1.example.com/disc.m3u8
#EXTINF:-1 tvg-id="HBOFamilyLatinAmerica.us" group-title="Family",HBO Family Latin America
https://s1.example.com/hbofam.m3u8
#EXTINF:-1 tvg-id="ELatinAmerica.us" group-title="Entertainment",E!
https://s1.example.com/e.m3u8
#EXTINF:-1 tvg-id="CMElCanaldelaMusica.ar" group-title="Undefined",CM
https://s1.example.com/cm.m3u8
#EXTINF:-1 tvg-id="pluto.south-park.ar" group-title="Kids",Comedy Central South Park
https://s1.example.com/sp.m3u8
`);
  const merged = mergeChannels(entries);
  assert.equal(merged.find((c) => /Discovery Channel/i.test(c.name))?.group, 'Documentales y Cultura');
  assert.equal(merged.find((c) => /HBO Family/i.test(c.name))?.group, 'Cine y Series Premium');
  assert.equal(merged.find((c) => /^E!$/i.test(c.name))?.group, 'Estilo de Vida y Variedades');
  assert.equal(merged.find((c) => /^CM$/i.test(c.name))?.group, 'Música');
  assert.equal(merged.find((c) => /South Park/i.test(c.name))?.group, 'Estilo de Vida y Variedades');
});

test('mergeChannels drops yt://, ytlive://, foreign tvkaista.net, and known corrupt streams and keeps Pluto FAST feeds separate', () => {
  const entries = parseM3U(`#EXTM3U
#EXTINF:-1 tvg-id="StarChannelLatinAmerica.us",Star Channel
https://live-fi.tvkaista.net/star-channel/live.m3u8
#EXTINF:-1 tvg-id="StarChannelLatinAmerica.us",Star Channel
https://cdnbarinas.tvzamora.com/starchannel/index.m3u8
#EXTINF:-1 tvg-id="Telefe.ar",Telefe
http://15.204.246.24:8080/TelefeHD/index.m3u8
#EXTINF:-1 tvg-id="Telefe.ar",Telefe
https://cdnbarinas.tvzamora.com/telefe/index.m3u8
#EXTINF:-1 tvg-id="ComedyCentralLatinAmerica.us",Comedy Central
https://cdnbarinas.tvzamora.com/comedy_central/index.m3u8
#EXTINF:-1 tvg-id="ComedyCentralPlutoTV.us",Comedy Central Pluto TV
https://jmp2.uk/plu-5ca671f215a62078d2ec0abf.m3u8
`);
  entries.push({
    tvgId: 'Telefe.ar',
    tvgLogo: '',
    tvgCountry: 'AR',
    group: 'Aire y Locales',
    userAgent: '',
    referrer: '',
    rawName: 'Telefe',
    name: 'Telefe',
    quality: '',
    flags: [],
    url: 'yt://channel/UCHc3el42hXKKhjs_1vzWk9A',
    sourceName: 'Test',
    sourceUrl: 'test://local'
  });
  entries.push({
    tvgId: 'LaNacionPlus.ar',
    tvgLogo: '',
    tvgCountry: 'AR',
    group: 'Noticias y Actualidad',
    userAgent: '',
    referrer: '',
    rawName: 'LN+',
    name: 'LN+',
    quality: '',
    flags: [],
    url: 'ytlive://lanacion',
    sourceName: 'Test',
    sourceUrl: 'test://local'
  });

  const merged = mergeChannels(entries);
  const star = merged.find((c: { lineupRank: number | null }) => c.lineupRank === 58);
  const telefe = merged.find((c: { lineupRank: number | null }) => c.lineupRank === 1);
  const comedyLinear = merged.find((c: { lineupRank: number | null }) => c.lineupRank === 77);
  const ln = merged.find((c: { name: string }) => c.name === 'LN+');
  assert.ok(star);
  assert.deepEqual(
    star.sources.map((s: { url: string }) => s.url),
    ['https://cdnbarinas.tvzamora.com/starchannel/index.m3u8']
  );
  assert.ok(telefe);
  assert.deepEqual(
    telefe.sources.map((s: { url: string }) => s.url),
    ['https://cdnbarinas.tvzamora.com/telefe/index.m3u8']
  );
  assert.ok(comedyLinear);
  assert.deepEqual(
    comedyLinear.sources.map((s: { url: string }) => s.url),
    ['https://cdnbarinas.tvzamora.com/comedy_central/index.m3u8']
  );
  assert.equal(ln, undefined);
});

test('curated-ar has zero YouTube links, complete logos across all 11 categories, and health rejects Pluto takedown slates', async () => {
  const { SUPPLEMENTAL_AR_ENTRIES, LINEUP_66_SPECS } = await import('./curated-ar.js');
  const { CATEGORY_ORDER } = await import('./m3u.js');
  const { checkSourceOnce, isDirectHttpsSource, isPlutoTakedownSlate } = await import('./health.js');

  const validCategories = new Set(CATEGORY_ORDER.filter((c) => c !== 'Otros'));
  for (const spec of LINEUP_66_SPECS) {
    assert.ok(validCategories.has(spec.group), `Invalid category ${spec.group} on ${spec.name}`);
  }
  for (const e of SUPPLEMENTAL_AR_ENTRIES) {
    assert.ok(!/^yt(live)?:\/\//i.test(e.url), `Unexpected YouTube URL on ${e.name}: ${e.url}`);
    assert.ok(!/youtube\.com|youtu\.be/i.test(e.url), `Unexpected YouTube domain on ${e.name}`);
    assert.ok(e.tvgLogo && /^https?:\/\//.test(e.tvgLogo), `Missing logo on ${e.name}`);
  }

  const ytRes = await checkSourceOnce({ url: 'ytlive://lanacion', userAgent: '', referrer: '' });
  assert.equal(ytRes.status, 'dead');
  assert.equal(isDirectHttpsSource({ url: '/api/pluto-stream/abc123.m3u8', userAgent: '', referrer: '' }), true);
  assert.equal(
    isPlutoTakedownSlate('#EXTM3U\n#EXTINF:5,\nhttps://siloh.plutotv.net/_ptv_takedownslates_all_1500/seg1.ts\n'),
    true
  );
  assert.equal(
    SUPPLEMENTAL_AR_ENTRIES.some((e) => /\badult\b|adult\s*swim/i.test(e.name) || /\badult\b/i.test(e.tvgId)),
    false
  );
  assert.equal(
    SUPPLEMENTAL_AR_ENTRIES.some((e) => e.name === 'Los Simpson 24/7' && e.url.startsWith('/api/nuvia-stream/')),
    true
  );
});

test('excludes all Adult channels and broken static Pluto/Xtrema URLs while keeping Pluto v4 & Los Simpson 24/7', async () => {
  const { isCuratedLineupChannel, isExcludedAdultChannel } = await import('./m3u.js');
  const { SUPPLEMENTAL_AR_ENTRIES } = await import('./curated-ar.js');

  const rawM3u = `#EXTM3U
#EXTINF:-1 tvg-id="AdultSwimLatinAmerica.us",Adult Swim
https://cdn.example.com/adultswim.m3u8
#EXTINF:-1 tvg-id="",Adult Swim - Samurai Jack
https://adultswim-vodlive.cdn.turner.com/live/samurai/playlist.m3u8
#EXTINF:-1 tvg-id="AdultChannel.uk",Adult TV
https://cdn.example.com/adulttv.m3u8
#EXTINF:-1 tvg-id="pluto.naruto.ar",Naruto
https://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/1234/master.m3u8
#EXTINF:-1 tvg-id="Xtrema.ar",Xtrema Cine
https://stmv1.cnarlatam.com/xtrema/playlist.m3u8
#EXTINF:-1 tvg-id="pluto.naruto.ar",Naruto
/api/pluto-stream/61b23c4d5e6f7a8b9c0d1e2f.m3u8
`;

  const parsed = parseM3U(rawM3u);
  assert.equal(parsed.length, 0);

  const manualEntries = [
    ...parsed,
    {
      tvgId: 'AdultSwim.us',
      tvgLogo: '',
      tvgCountry: 'US',
      group: 'Kids',
      userAgent: '',
      referrer: '',
      rawName: 'Adult Swim Rick and Morty',
      name: 'Adult Swim Rick and Morty',
      quality: '',
      flags: [],
      url: 'https://cdn.example.com/rick.m3u8',
      sourceName: 'Test',
      sourceUrl: 'test://local'
    },
    {
      tvgId: 'pluto.naruto.ar',
      tvgLogo: '',
      tvgCountry: 'AR',
      group: 'Anime',
      userAgent: '',
      referrer: '',
      rawName: 'Naruto',
      name: 'Naruto',
      quality: '',
      flags: [],
      url: 'https://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/1234/master.m3u8',
      sourceName: 'Test',
      sourceUrl: 'test://local'
    },
    {
      tvgId: 'pluto.naruto.ar',
      tvgLogo: 'https://images.pluto.tv/naruto.png',
      tvgCountry: 'AR',
      group: 'Anime',
      userAgent: '',
      referrer: '',
      rawName: 'Naruto',
      name: 'Naruto',
      quality: '',
      flags: [],
      url: '/api/pluto-stream/61b23c4d5e6f7a8b9c0d1e2f.m3u8',
      sourceName: 'Pluto TV Argentina',
      sourceUrl: 'https://boot.pluto.tv/v4/start?coditv_region=ar'
    },
    ...SUPPLEMENTAL_AR_ENTRIES.filter((e) => e.tvgId.endsWith('.lat'))
  ];

  const merged = mergeChannels(manualEntries);
  assert.equal(merged.some((c) => isExcludedAdultChannel(c)), false);
  assert.equal(merged.some((c) => /\badult\b/i.test(c.name)), false);

  const naruto = merged.find((c) => c.tvgId === 'pluto.naruto.ar');
  assert.ok(naruto);
  assert.equal(naruto.is247, true);
  assert.equal(isCuratedLineupChannel(naruto), true);
  assert.deepEqual(
    naruto.sources.map((s: { url: string }) => s.url),
    ['/api/pluto-stream/61b23c4d5e6f7a8b9c0d1e2f.m3u8']
  );

  const simpson = merged.find((c) => c.name === 'Los Simpson 24/7');
  assert.ok(simpson);
  assert.equal(simpson.is247, true);
  assert.equal(isCuratedLineupChannel(simpson), true);
  assert.equal(simpson.group, 'Estilo de Vida y Variedades');
});
