import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseXmltvDate,
  parseXmltv,
  buildEpgIndex,
  getNowNextForChannel,
  getScheduleForChannel
} from './epg.js';

test('parseXmltvDate parses UTC and timezone-offset XMLTV timestamps', () => {
  const utc = parseXmltvDate('20261211153000 +0000');
  const ar = parseXmltvDate('20261211123000 -0300');
  assert.equal(utc, ar);
  assert.equal(parseXmltvDate('invalid'), 0);
});

test('parseXmltv, buildEpgIndex, and getNowNextForChannel match channels by tvgId and alias', () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <tv>
    <channel id="Telefe.ar@SD">
      <display-name lang="es">Telefe</display-name>
    </channel>
    <channel id="Canal.TyC.Sports.ar">
      <display-name lang="es">Canal TyC Sports</display-name>
    </channel>
    <programme start="20261211120000 +0000" stop="20261211130000 +0000" channel="Telefe.ar@SD">
      <title lang="es">Telefe Noticias &amp; Más</title>
      <desc lang="es">Edición mediodía</desc>
    </programme>
    <programme start="20261211130000 +0000" stop="20261211143000 +0000" channel="Telefe.ar@SD">
      <title lang="es">Cortá por Lozano</title>
    </programme>
    <programme start="20261211120000 +0000" stop="20261211140000 +0000" channel="Canal.TyC.Sports.ar">
      <title lang="es">Sportia</title>
    </programme>
    <programme start="20261211140000 +0000" stop="20261211150000 +0000" channel="Canal.TyC.Sports.ar">
      <title lang="es">No Data</title>
    </programme>
  </tv>`;

  const parsed = parseXmltv(xml);
  const idx = buildEpgIndex([parsed]);
  const nowMs = Date.UTC(2026, 11, 11, 12, 30, 0);

  const telefeNow = getNowNextForChannel(idx, { name: 'Telefe', tvgId: 'telefe.ar' }, nowMs);
  assert.ok(telefeNow);
  assert.equal(telefeNow.now?.title, 'Telefe Noticias & Más');
  assert.equal(telefeNow.next?.title, 'Cortá por Lozano');

  const tycNow = getNowNextForChannel(idx, { name: 'TyC Sports', tvgId: '' }, nowMs);
  assert.ok(tycNow);
  assert.equal(tycNow.now?.title, 'Sportia');
  assert.equal(tycNow.next, null);

  const sched = getScheduleForChannel(idx, { name: 'Telefe', tvgId: 'telefe.ar' }, nowMs);
  assert.equal(sched.length, 2);
  assert.equal(sched[0].isLive, true);
  assert.equal(sched[1].isLive, false);
});
