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
test('資源レーダー・灯台重ね表示・地域別順位がある', () => {
  assert.match(main, /資源レーダー（生産量の変化・実データ）/);
  assert.match(main, /資源量の推定や公式の資源評価ではなく/);
  assert.match(main, /灯台（座標あり）も地図に重ねて表示する/);
  assert.match(main, /全国順位/);
  assert.match(main, /marine-region-/);
});
test('漁港・灯台CSVと魚種推移サマリーと他プロジェクト連携がある', () => {
  assert.match(main, /漁港の検索結果をCSVで保存（出典付き）/);
  assert.match(main, /灯台の検索結果をCSVで保存（出典付き）/);
  assert.match(main, /最新値のピーク比/);
  assert.match(main, /値のある年のみ・補間なし/);
  assert.match(main, /他プロジェクト連携（関連プラットフォーム）/);
  assert.match(main, /japan-future-lab\.pages\.dev/);
  assert.match(main, /japan-travel-map-eny\.pages\.dev/);
});
