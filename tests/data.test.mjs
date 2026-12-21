import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const base = new URL('../public/data/marine/', import.meta.url);
const index = JSON.parse(readFileSync(new URL('index.json', base), 'utf8'));
test('実データの出典・利用条件・件数がある', () => {
  assert.equal(index.series.length, 29);
  assert.ok(index.seriesTotal > 20000);
  assert.ok(index.ports.count > 500);
  assert.match(JSON.stringify(index.sources), /PDL1\.0/);
  assert.match(JSON.stringify(index.sources), /ODbL/);
  assert.match(JSON.stringify(index.sources), /政府標準利用規約/);
  for (const s of index.series) assert.ok(existsSync(new URL(s.file, base)), s.file);
  for (const f of index.ports.files) assert.ok(existsSync(new URL(f, base)), f);
});
test('魚種別・カタログ実データがある', () => {
  const species = JSON.parse(readFileSync(new URL('species.json', base), 'utf8'));
  assert.equal(species.groups.length, 6);
  assert.ok(species.groups.reduce((a, g) => a + g.count, 0) > 3000);
  assert.ok(species.nationalIndicators.length >= 2);
  assert.match(species.source.license, /政府標準利用規約/);
  const catalog = JSON.parse(readFileSync(new URL('catalog.json', base), 'utf8'));
  assert.ok(catalog.count >= 100);
  assert.ok(catalog.items.every((x) => x.title && x.url.startsWith('http')));
});
test('漁港再取得・灯台・カタログ拡充がある', () => {
  assert.equal(index.ports.count, 598);
  assert.equal(index.portsRetrievedAt, '2026-12-21');
  assert.equal(index.catalog.count, 278);
  const lh = JSON.parse(readFileSync(new URL('lighthouses.json', base), 'utf8'));
  assert.equal(lh.count, 248);
  assert.ok(lh.withCoords >= 200);
  assert.match(lh.source.license, /CC0/);
  assert.ok(lh.items.every((x) => x[0] && /^Q\d+$/.test(x[3])));
});
