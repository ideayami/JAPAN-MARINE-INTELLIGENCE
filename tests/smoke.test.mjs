import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /jfa\.maff\.go\.jp/);
  assert.match(main, /fra\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('全国水産マップ・推移グラフ・CSVがある', () => {
  assert.match(main, /全国水産マップ/);
  assert.match(main, /推移グラフ/);
  assert.match(main, /CSVで保存/);
  assert.match(main, /前回値との増減率/);
  assert.match(main, /非公開の漁場位置や個人の操業位置は含みません/);
});
test('魚種別分析とカタログがある', () => {
  assert.match(main, /魚種別分析（実データ）/);
  assert.match(main, /漁業・水産関連データセットカタログ/);
  assert.match(main, /令和3年漁業・養殖業生産統計/);
});
test('灯台データベースがある', () => {
  assert.match(main, /灯台データベース（実データ）/);
  assert.match(main, /漁港598件/);
  assert.match(main, /カタログメタデータ278件/);
});
