import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const base = new URL('../public/data/marine/', import.meta.url);
const index = JSON.parse(readFileSync(new URL('index.json', base), 'utf8'));
test('実データの出典・利用条件・件数がある', () => {
  assert.equal(index.series.length, 17);
  assert.ok(index.seriesTotal > 10000);
  assert.ok(index.ports.count > 500);
  assert.match(JSON.stringify(index.sources), /PDL1\.0/);
  assert.match(JSON.stringify(index.sources), /ODbL/);
  for (const s of index.series) assert.ok(existsSync(new URL(s.file, base)), s.file);
  for (const f of index.ports.files) assert.ok(existsSync(new URL(f, base)), f);
});
