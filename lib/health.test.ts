import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafePublicUrl,
  sortChannelSources,
  rewriteM3u8Playlist,
  extractFirstVariantUri,
  parseMediaPlaylistInfo
} from './health.js';

test('isSafePublicUrl blocks loopback, private, and link-local addresses', () => {
  assert.equal(isSafePublicUrl('https://cdn.example.com/live.m3u8'), true);
  assert.equal(isSafePublicUrl('http://stream.coninfo.net:1935/live/playlist.m3u8'), true);
  assert.equal(isSafePublicUrl('http://127.0.0.1:3000/test.m3u8'), false);
  assert.equal(isSafePublicUrl('http://localhost/test.m3u8'), false);
  assert.equal(isSafePublicUrl('http://169.254.169.254/latest/meta-data/'), false);
  assert.equal(isSafePublicUrl('http://10.0.0.5/stream.m3u8'), false);
  assert.equal(isSafePublicUrl('http://192.168.1.10/stream.m3u8'), false);
  assert.equal(isSafePublicUrl('http://172.16.0.1/stream.m3u8'), false);
  assert.equal(isSafePublicUrl('file:///etc/passwd'), false);
});

test('sortChannelSources ranks ok (lowest latency) -> stale -> unknown -> geo -> timeout -> dead', () => {
  const sorted = sortChannelSources([
    { url: 'dead', status: 'dead', latency: 50 },
    { url: 'stale', status: 'stale', latency: 100 },
    { url: 'ok-slow', status: 'ok', latency: 400 },
    { url: 'geo', status: 'geo', latency: 90 },
    { url: 'ok-fast', status: 'ok', latency: 120 },
    { url: 'timeout', status: 'timeout', latency: 6000 }
  ]);
  assert.deepEqual(
    sorted.map((s) => s.url),
    ['ok-fast', 'ok-slow', 'stale', 'geo', 'timeout', 'dead']
  );
});

test('rewriteM3u8Playlist rewrites variants, segments, and EXT-X-KEY URIs through /proxy', () => {
  const m3u8 = `#EXTM3U
#EXT-X-VERSION:3
#EXT-X-KEY:METHOD=AES-128,URI="keys/key1.bin"
#EXT-X-MAP:URI="init.mp4"
#EXTINF:4.0,
seg001.ts
https://other.cdn.net/seg002.ts
`;
  const rewritten = rewriteM3u8Playlist(
    m3u8,
    'https://origin.example.com/hls/live.m3u8',
    '/proxy?cid=ch1&url='
  );
  assert.match(
    rewritten,
    /#EXT-X-KEY:METHOD=AES-128,URI="\/proxy\?cid=ch1&url=https%3A%2F%2Forigin\.example\.com%2Fhls%2Fkeys%2Fkey1\.bin"/
  );
  assert.match(
    rewritten,
    /#EXT-X-MAP:URI="\/proxy\?cid=ch1&url=https%3A%2F%2Forigin\.example\.com%2Fhls%2Finit\.mp4"/
  );
  assert.match(
    rewritten,
    /\/proxy\?cid=ch1&url=https%3A%2F%2Forigin\.example\.com%2Fhls%2Fseg001\.ts/
  );
  assert.match(
    rewritten,
    /\/proxy\?cid=ch1&url=https%3A%2F%2Fother\.cdn\.net%2Fseg002\.ts/
  );
});

test('extractFirstVariantUri and parseMediaPlaylistInfo parse relative URIs cleanly', () => {
  const master = `#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=1500000
720p/index.m3u8
`;
  assert.equal(
    extractFirstVariantUri(master, 'https://cdn.test/live/master.m3u8'),
    'https://cdn.test/live/720p/index.m3u8'
  );

  const media = `#EXTM3U
#EXT-X-TARGETDURATION:6
#EXT-X-MEDIA-SEQUENCE:42
#EXT-X-PROGRAM-DATE-TIME:2026-12-13T18:00:00.000Z
#EXTINF:6.0,
seg42.ts
#EXTINF:6.0,
seg43.ts
`;
  const info = parseMediaPlaylistInfo(media, 'https://cdn.test/live/720p/index.m3u8');
  assert.equal(info.mediaSequence, 42);
  assert.equal(info.targetDurationSec, 6);
  assert.equal(info.lastProgramDateTimeMs, Date.parse('2026-12-13T18:00:00.000Z'));
  assert.equal(info.firstSegmentUri, 'https://cdn.test/live/720p/seg42.ts');
  assert.equal(info.lastSegmentUri, 'https://cdn.test/live/720p/seg43.ts');
});

test('sortChannelSources prefers direct https sources over http or header-gated ones', () => {
  const sorted = sortChannelSources([
    { url: 'http://fast.example.com/live.m3u8', status: 'ok', latency: 80 },
    { url: 'https://hdr.example.com/live.m3u8', status: 'ok', latency: 90, referrer: 'https://ref.test' },
    { url: 'https://direct.example.com/live.m3u8', status: 'ok', latency: 500 }
  ]);
  assert.equal(sorted[0].url, 'https://direct.example.com/live.m3u8');
});

test('rewriteM3u8Playlist with proxySegments=false keeps https segments direct while proxying sub-playlists and http segments', () => {
  const master = `#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=1200000
720p/live.m3u8
`;
  const rewrittenMaster = rewriteM3u8Playlist(
    master,
    'https://origin.example.com/master.m3u8',
    '/proxy?seg=0&url=',
    { proxySegments: false }
  );
  assert.match(rewrittenMaster, /\/proxy\?seg=0&url=https%3A%2F%2Forigin\.example\.com%2F720p%2Flive\.m3u8/);

  const media = `#EXTM3U
#EXT-X-KEY:METHOD=AES-128,URI="keys/k.bin"
#EXTINF:4.0,
seg1.ts
http://plain.example.com/seg2.ts
`;
  const rewrittenMedia = rewriteM3u8Playlist(
    media,
    'https://cdn.example.com/720p/live.m3u8',
    '/proxy?seg=0&url=',
    { proxySegments: false }
  );
  assert.match(rewrittenMedia, /URI="https:\/\/cdn\.example\.com\/720p\/keys\/k\.bin"/);
  assert.match(rewrittenMedia, /^https:\/\/cdn\.example\.com\/720p\/seg1\.ts$/m);
  assert.match(rewrittenMedia, /\/proxy\?seg=0&url=http%3A%2F%2Fplain\.example\.com%2Fseg2\.ts/);
});

test('sortChannelSources always prefers direct https over http and keeps geo direct https ahead of proxied geo', () => {
  const sorted = sortChannelSources([
    { url: 'http://cdn.example.com/live.m3u8', status: 'geo', latency: 100 },
    { url: 'https://cdn.example.com/live.m3u8', status: 'geo', latency: 250 },
    { url: 'http://fast-http.example.com/live.m3u8', status: 'ok', latency: 80 },
    { url: 'https://hls.example.com/live.m3u8', status: 'ok', latency: 3200 }
  ]);
  assert.deepEqual(
    sorted.map((s) => s.url),
    [
      'https://hls.example.com/live.m3u8',
      'http://fast-http.example.com/live.m3u8',
      'https://cdn.example.com/live.m3u8',
      'http://cdn.example.com/live.m3u8'
    ]
  );
});
