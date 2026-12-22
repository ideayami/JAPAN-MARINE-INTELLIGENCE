import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const FISHERIES = ['都道府県別漁獲量','魚種別漁獲量','漁業種類別生産量','漁業生産額','年間漁獲量の推移','漁業経営体数','漁業就業者数','全国ランキング'];
const AQUACULTURE = ['ブリ','マダイ','クロマグロ','カキ','ホタテ','ノリ','ワカメ','コンブ','サーモン'];
const RESOURCES = ['魚種別資源評価','漁獲量の変化','漁獲可能量（TAC）','漁獲規制情報','禁漁期間','海域別資源状況','資源管理制度'];
const PORTS = ['漁港一覧','漁港所在地','漁港の種類','管理主体','漁港関連統計','整備・改修情報'];
const ENVIRONMENT = ['海水温の変化','海洋酸性化','赤潮情報','海洋ごみ','海洋環境の長期変化','魚種別生息環境研究'];

const SOURCES = [
  { name: '水産庁', url: 'https://www.jfa.maff.go.jp/', note: '漁業・養殖業生産統計・資源管理' },
  { name: '水産研究・教育機構', url: 'https://www.fra.go.jp/', note: '水産資源評価・研究成果' },
  { name: '気象庁', url: 'https://www.jma.go.jp/', note: '海面水温・海洋観測' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '漁業統計・地域別統計' },
];


const CATEGORY_INFO: Record<string, { summary: string; source: string; url: string }> = {
  '魚種別資源評価': { summary: '水産研究・教育機構が192魚種の資源評価を実施し、魚種・系群ごとに結果を公表しています。評価対象魚種と海域・系群の一覧が公式ページで確認できます。', source: '水産研究・教育機構「資源評価対象魚種一覧」', url: 'https://www.fra.go.jp/shigen/fisheries_resources/stock_assessment_result/enshi_kokushi_betsu.html' },
  '漁獲量の変化': { summary: '資源評価では漁獲量・努力量・体長組成等のデータを収集し、資源量と漁獲の強さの水準と動向を把握します。魚種ごとの推移は公式の評価結果で確認できます。', source: '水産庁「我が国周辺の水産資源」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r03_h/trend/1/t1_3_1.html' },
  '漁獲可能量（TAC）': { summary: 'TACは魚種ごとに年間の漁獲可能量を定める制度です。対象はクロマグロ、サンマ、スケトウダラ、マアジ、マイワシ、サバ類、スルメイカ、ズワイガニ等で、資源評価に基づき毎年決定されます。', source: '水産庁「我が国の資源管理」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r01_h/trend/1/t1_1_2.html' },
  '漁獲規制情報': { summary: '資源管理は投入量規制・技術的規制・産出量規制（TAC）を組み合わせて行われます。漁業ごとの具体的な規制は水産庁・都道府県の公式情報で確認してください。', source: '水産庁「我が国の資源管理」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r01_h/trend/1/t1_1_2.html' },
  '禁漁期間': { summary: '禁漁期間は魚種・漁業・海域ごとに定められます。全国一律の期間はないため、対象魚種と海域を指定して水産庁・都道府県の公式情報で確認してください。個別の期間はここでは未確認です（魚種・海域で異なるため）。', source: '水産庁', url: 'https://www.jfa.maff.go.jp/' },
  '海域別資源状況': { summary: '資源評価は系群・海域ごとに行われ、MSYベースの評価や高位・中位・低位の3区分による評価が公表されています。', source: '水産庁「我が国周辺の水産資源」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r03_h/trend/1/t1_3_1.html' },
  '資源管理制度': { summary: '新漁業法ではMSYを達成する目標を設定し、管理手法はTACを基本とすることとされています。特定水産資源ごとに目標管理基準値・限界管理基準値が定められます。', source: '水産庁「我が国の資源管理」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r01_h/trend/1/t1_1_2.html' },
  '海水温の変化': { summary: '気象庁・文部科学省の報告書では、日本近海の年平均海面水温は近年（1995〜2024年）で20世紀初めに比べ+1.19℃とされています。', source: '気象庁「日本の気候変動2025」', url: 'https://www.data.jma.go.jp/cpdinfo/ccj/2025/html_honpen/cc2025_honpen_2.html' },
  '海洋酸性化': { summary: '気象庁によると日本近海の表面海水中のpHは1998〜2025年に10年あたり0.022低下し、世界平均と同程度の割合で海洋酸性化が進行しています。', source: '気象庁「海洋の健康診断表」', url: 'https://ds.data.jma.go.jp/kaiyou/shindan/a_3/pHtrend_jpn/pHtrend_jpn.html' },
  '赤潮情報': { summary: '赤潮は養殖魚類の被害やノリへの影響を引き起こすため、発生予察・モニタリング・防除技術の研究が進められています。現在の発生状況は都道府県等の公式情報で確認してください。', source: '環境省（有明海・八代海等再生関連資料）', url: 'https://www.env.go.jp/council/content/i_13/000300282.pdf' },
  '海洋ごみ': { summary: '海洋ごみは海岸機能の低下や環境・景観の悪化、船舶航行の妨げが懸念され、都道府県・市町村による回収・処理への支援が行われています。', source: '環境省（海岸漂着物等地域対策推進事業）', url: 'https://www.env.go.jp/council/content/i_13/000300282.pdf' },
  '海洋環境の長期変化': { summary: '気象庁は海面水温・海面水位・pHなどの長期変化を「海洋の健康診断表」と気候変動報告書で公表しています。', source: '気象庁「日本の気候変動2025」', url: 'https://www.data.jma.go.jp/cpdinfo/ccj/2025/html_honpen/cc2025_honpen_2.html' },
  '魚種別生息環境研究': { summary: '水産研究・教育機構と都道府県水産試験研究機関等が、市場調査・調査船による海洋観測・生物学的調査を通じて資源と生息環境の研究を行っています。', source: '水産庁「我が国周辺の水産資源」', url: 'https://www.jfa.maff.go.jp/j/kikaku/wpaper/r03_h/trend/1/t1_3_1.html' },
};

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN MARINE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/data">実データ</a>
        <a href="#/species">魚種別</a>
        <a href="#/radar">資源レーダー</a>
        <a href="#/fisheries">漁業統計</a>
        <a href="#/aquaculture">養殖業分析</a>
        <a href="#/resources">水産資源</a>
        <a href="#/ports">漁港</a>
        <a href="#/environment">海洋環境</a>
        <a href="#/regions">地域別</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AI水産相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN MARINE INTELLIGENCE — 全国水産業・漁業・養殖業・海洋資源インテリジェンスプラットフォーム</p>
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '未取得のデータを架空の数値で埋めません。資源量の推定値と実測値を混同せず、専門機関の評価とAI独自分析を区別します。非公開の漁場位置や個人の操業位置は表示しません。');
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-marine-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}


const RELATED_PROJECTS = [
  { name: 'JAPAN FUTURE LAB', url: 'https://japan-future-lab.pages.dev/', note: '日本全国の社会問題・地域課題・統計データの可視化と将来シミュレーション。水産業の背景となる人口・地域の変化をあわせて確認できます。' },
  { name: 'JAPAN TRAVEL MAP', url: 'https://japan-travel-map-eny.pages.dev/', note: '日本全国のお出かけ・観光情報。漁港のある地域への旅行・訪問の参考にできます（漁港の営業・見学可否は未確認のため公式情報で確認してください）。' },
];
function relatedProjects(): HTMLElement {
  const box = el('section', '');
  box.append(el('h2', '', '他プロジェクト連携（関連プラットフォーム）'),
    el('p', 'meta', '同じ完全無料の方針で公開している関連プラットフォームへのリンクです。データの出典・確認状態は各サイトの表示に従ってください。'));
  const grid = el('div', 'card-grid');
  for (const proj of RELATED_PROJECTS) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '関連サイトを開く');
    link.href = proj.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', proj.name), el('p', '', proj.note), link);
    grid.append(card);
  }
  box.append(grid);
  return box;
}


interface SeriesMeta { file: string; code: string; name: string; unit: string; category: string; from: number; to: number; years: number[]; count: number }
interface MarineIndex { retrievedAt: string; prefectures: string[]; series: SeriesMeta[]; seriesTotal: number; ports: { files: string[]; count: number }; portsRetrievedAt?: string; species?: { file: string; groups: number; items: number; count: number }; catalog?: { file: string; count: number }; lighthouses?: { file: string; count: number; withCoords: number }; sources: Array<{ name: string; url: string; license: string; note: string }> }
interface SeriesData { code: string; name: string; unit: string; category: string; rows: Array<[number, Array<number | null>]> }
type PortRow = [string, number, number, string, number];

let indexCache: MarineIndex | null = null;
const seriesCache = new Map<string, SeriesData>();
async function loadIndex(): Promise<MarineIndex> {
  if (!indexCache) {
    const res = await fetch('data/marine/index.json');
    if (!res.ok) throw new Error(`index.json HTTP ${res.status}`);
    indexCache = (await res.json()) as MarineIndex;
  }
  return indexCache;
}
async function loadSeries(meta: SeriesMeta): Promise<SeriesData> {
  const cached = seriesCache.get(meta.file);
  if (cached) return cached;
  const res = await fetch(`data/marine/${meta.file}`);
  if (!res.ok) throw new Error(`${meta.file} HTTP ${res.status}`);
  const data = (await res.json()) as SeriesData;
  seriesCache.set(meta.file, data);
  return data;
}
function sourceNote(index: MarineIndex): HTMLElement {
  const box = el('div', 'card notice');
  box.append(el('h3', '', '出典・取得日・利用条件'));
  for (const src of index.sources) {
    const a = el('a', '', src.name); a.href = src.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const line = el('p', 'meta');
    line.append(a, document.createTextNode(`／取得日：${index.retrievedAt}／利用条件：${src.license}。${src.note}`));
    box.append(line);
  }
  box.append(el('p', 'meta', '値がない年・都道府県は「データなし」と表示し、0とは扱いません。対象期間は系列ごとに表示します。'));
  return box;
}
function makeTable(headers: string[]): [HTMLTableElement, HTMLTableSectionElement] {
  const table = el('table', 'data-table');
  const thead = el('thead'); const tr = el('tr');
  for (const h of headers) tr.append(el('th', '', h));
  thead.append(tr);
  const tbody = el('tbody');
  table.append(thead, tbody);
  return [table, tbody];
}
const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString('ja-JP'));
const pct = (v: number | null): string => (v === null || !Number.isFinite(v) ? 'データなし' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`);
function downloadCsv(filename: string, rows: string[][]): void {
  const esc = (c: string) => `"${c.replace(/"/g, '""')}"`;
  const blob = new Blob(['\uFEFF' + rows.map((r) => r.map(esc).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function trendChart(rows: Array<[number, Array<number | null>]>, prefIdx: number, unit: string): HTMLElement {
  const pts = rows.map(([y, vs]) => [y, vs[prefIdx] ?? null] as [number, number | null]).filter((x): x is [number, number] => x[1] !== null);
  const box = el('div', 'card chart-card');
  if (pts.length < 2) { box.append(el('p', 'meta', '推移グラフ：値が2件未満のため描画できません（データなし）。')); return box; }
  const W = 720, H = 220, pad = 44;
  const xs = pts.map((x) => x[0]), ys = pts.map((x) => x[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sx = (x: number) => pad + ((x - x0) / Math.max(1, x1 - x0)) * (W - pad * 2);
  const sy = (y: number) => H - pad - ((y - y0) / Math.max(1, y1 - y0)) * (H - pad * 2);
  // null years break the line: build segments from original rows
  let d = ''; let pen = false;
  for (const [y, vs] of rows) { const v = vs[prefIdx] ?? null; if (v === null) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${sx(y).toFixed(1)},${sy(v).toFixed(1)} `; pen = true; }
  const latest = pts[pts.length - 1]!;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="推移グラフ" class="chart"><line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" class="chart-axis"/><path d="${d}" class="chart-line"/><circle cx="${sx(latest[0])}" cy="${sy(latest[1])}" r="4" class="chart-dot"/><text x="${pad}" y="${H - 14}" class="chart-label">${x0}年</text><text x="${W - pad - 52}" y="${H - 14}" class="chart-label">${x1}年</text><text x="${pad}" y="20" class="chart-label">最大 ${fmt(y1)}${unit}</text><text x="${pad}" y="${H - pad - 6}" class="chart-label">最小 ${fmt(y0)}${unit}</text></svg>`;
  box.append(el('p', 'meta', `最新：${latest[0]}年 ${fmt(latest[1])}${unit}／値のある年：${pts.length}年分（データなしの年は線を切って表示し、補間しません）`));
  return box;
}

async function renderStats(title: string, presetCategory = '全て'): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', '都道府県別の実データを、系列・年・都道府県で検索・絞り込みできます。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  page.append(status);
  root.replaceChildren(page);
  let index: MarineIndex;
  try { index = await loadIndex(); } catch { status.textContent = '実データを取得できませんでした（未取得）。時間をおいて再度お試しください。'; return; }
  status.remove();
  const summary = el('div', 'card-grid');
  for (const [label, value] of [['統計系列', `${index.series.length}系列`], ['値の件数', `${index.seriesTotal.toLocaleString('ja-JP')}件`], ['漁港（名称・座標）', `${index.ports.count.toLocaleString('ja-JP')}件`], ['取得日', index.retrievedAt]] as Array<[string, string]>) {
    const card = el('article', 'card stat-card');
    card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
    summary.append(card);
  }
  const controls = el('div', 'controls');
  const catSel = el('select', 'input'); catSel.setAttribute('aria-label', '分類');
  for (const c of ['全て', ...Array.from(new Set(index.series.map((x) => x.category)))]) { const o = el('option', '', c); o.value = c; catSel.append(o); }
  catSel.value = presetCategory;
  const seriesSel = el('select', 'input'); seriesSel.setAttribute('aria-label', '統計系列');
  const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '年');
  const prefSel = el('select', 'input'); prefSel.setAttribute('aria-label', '推移を見る都道府県');
  index.prefectures.forEach((name, i) => { const o = el('option', '', name); o.value = String(i); prefSel.append(o); });
  const search = el('input', 'input'); search.placeholder = '都道府県名で検索'; search.setAttribute('aria-label', '都道府県名で検索');
  const sortSel = el('select', 'input'); sortSel.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['desc', '値の大きい順'], ['asc', '値の小さい順'], ['pref', '都道府県順']]) { const o = el('option', '', label); o.value = v ?? ''; sortSel.append(o); }
  controls.append(catSel, seriesSel, yearSel, search, sortSel, prefSel);
  const info = el('p', 'meta');
  const csvBtn = el('button', 'button secondary', '表示中をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['順位', '都道府県', '値', '単位', '年', '全国合計に占める割合', '前回値との増減率']);
  const trendTitle = el('h2', '', '都道府県別の推移');
  const [trendTable, trendBody] = makeTable(['年', '値', '単位']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const trendWrap = el('div', 'table-wrap'); trendWrap.append(trendTable);
  const chartSlot = el('div');
  page.append(summary, controls, info, csvBtn, wrap, trendTitle, chartSlot, trendWrap, sourceNote(index));

  const fillSeries = () => {
    const list = index.series.filter((x) => catSel.value === '全て' || x.category === catSel.value);
    seriesSel.replaceChildren(...list.map((x) => { const o = el('option', '', `${x.name}（${x.from}〜${x.to}年・${x.unit}）`); o.value = x.file; return o; }));
  };
  const draw = async () => {
    const meta = index.series.find((x) => x.file === seriesSel.value);
    if (!meta) return;
    if (!yearSel.options.length || yearSel.dataset.file !== meta.file) {
      yearSel.replaceChildren(...[...meta.years].reverse().map((y) => { const o = el('option', '', `${y}年`); o.value = String(y); return o; }));
      yearSel.dataset.file = meta.file;
    }
    const data = await loadSeries(meta);
    const year = Number(yearSel.value);
    const rowIdx = data.rows.findIndex(([y]) => y === year);
    const row = rowIdx >= 0 ? data.rows[rowIdx] : undefined;
    const prevRow = rowIdx > 0 ? data.rows[rowIdx - 1] : undefined;
    const values = index.prefectures.map((name, i) => {
      const value = row ? (row[1][i] ?? null) : null;
      const prev = prevRow ? (prevRow[1][i] ?? null) : null;
      return { name, value, change: value !== null && prev !== null && prev !== 0 ? ((value - prev) / Math.abs(prev)) * 100 : null };
    });
    const total = values.reduce((sum, x) => sum + (x.value ?? 0), 0);
    const present = values.filter((x) => x.value !== null).length;
    const ranked = [...values].filter((x) => x.value !== null).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
    const rankOf = new Map(ranked.map((x, i) => [x.name, i + 1]));
    let shown = values.filter((x) => x.name.includes(search.value.trim()));
    if (sortSel.value === 'desc') shown = [...shown].sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    if (sortSel.value === 'asc') shown = [...shown].sort((a, b) => (a.value ?? Infinity) - (b.value ?? Infinity));
    tbody.replaceChildren(...shown.map((x) => {
      const tr = el('tr');
      const share = x.value !== null && total !== 0 ? `${((x.value / total) * 100).toFixed(2)}%` : 'データなし';
      tr.append(el('td', '', x.value === null ? '—' : String(rankOf.get(x.name) ?? '—')), el('td', '', x.name), el('td', '', fmt(x.value)), el('td', '', meta.unit), el('td', '', `${year}年`), el('td', '', share), el('td', '', pct(x.change)));
      return tr;
    }));
    if (!shown.length) { const tr = el('tr'); const td = el('td', '', '該当する都道府県がありません。'); td.colSpan = 7; tr.append(td); tbody.append(tr); }
    info.textContent = `${meta.name}（系列コード：${meta.code}）／対象期間：${meta.from}〜${meta.to}年／値の件数：${meta.count.toLocaleString('ja-JP')}件／表示：${shown.length}都道府県（${year}年）／${year}年の全国合計（値のある${present}都道府県の合計）：${present ? fmt(total) : 'データなし'}${meta.unit}${prevRow ? `／増減率は前回値（${prevRow[0]}年）との比較` : '／前回値がないため増減率はデータなし'}`;
    csvBtn.onclick = () => downloadCsv(`marine-${meta.code}-${year}.csv`, [
      ['出典', index.sources.map((x) => `${x.name}（${x.license}）`).join(' / ')], ['取得日', index.retrievedAt], ['系列', meta.name], ['系列コード', meta.code], ['単位', meta.unit], ['年', String(year)],
      ['順位', '都道府県', '値', '全国合計に占める割合(%)', '前回値との増減率(%)'],
      ...shown.map((x) => [x.value === null ? '' : String(rankOf.get(x.name) ?? ''), x.name, x.value === null ? '' : String(x.value), x.value !== null && total !== 0 ? ((x.value / total) * 100).toFixed(2) : '', x.change === null ? '' : x.change.toFixed(2)]),
    ]);
    const prefIdx = Number(prefSel.value);
    trendTitle.textContent = `${index.prefectures[prefIdx]}の推移：${meta.name}`;
    chartSlot.replaceChildren(trendChart(data.rows, prefIdx, meta.unit));
    trendBody.replaceChildren(...data.rows.map(([y, vs]) => {
      const tr = el('tr');
      tr.append(el('td', '', `${y}年`), el('td', '', fmt(vs[prefIdx] ?? null)), el('td', '', meta.unit));
      return tr;
    }));
  };
  catSel.addEventListener('change', () => { fillSeries(); void draw(); });
  seriesSel.addEventListener('change', () => { yearSel.replaceChildren(); void draw(); });
  yearSel.addEventListener('change', () => void draw());
  search.addEventListener('input', () => void draw());
  sortSel.addEventListener('change', () => void draw());
  prefSel.addEventListener('change', () => void draw());
  fillSeries();
  await draw();
}

async function renderPortsReal(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '漁港データベース（実データ）'), notice(),
    el('p', '', 'OpenStreetMapで名称が「漁港」で終わる地点・区域の名称と座標です。網羅性、所在地の都道府県、管理主体、漁港の種類は未確認です。'));
  const status = el('p', 'meta', '漁港データを読み込み中です…');
  page.append(status);
  root.replaceChildren(page);
  let index: MarineIndex; let ports: PortRow[] = [];
  try {
    index = await loadIndex();
    const chunks = await Promise.all(index.ports.files.map(async (f) => {
      const res = await fetch(`data/marine/${f}`);
      if (!res.ok) throw new Error(f);
      return ((await res.json()) as { ports: PortRow[] }).ports;
    }));
    ports = chunks.flat();
  } catch { status.textContent = '漁港データを取得できませんでした（未取得）。'; return; }
  status.remove();
  const search = el('input', 'input'); search.placeholder = '漁港名で検索（例：真鶴）'; search.setAttribute('aria-label', '漁港名で検索');
  const info = el('p', 'meta');
  const csvBtn = el('button', 'button secondary', '漁港の検索結果をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['漁港名', '緯度', '経度', '地図']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const draw = () => {
    const q = search.value.trim();
    const matched = ports.filter((x) => !q || x[0].includes(q));
    tbody.replaceChildren(...matched.slice(0, 200).map(([name, lat, lon, type, id]) => {
      const tr = el('tr');
      const a = el('a', '', '地図で開く');
      a.href = `https://www.openstreetmap.org/${type}/${id}`; a.target = '_blank'; a.rel = 'noopener noreferrer';
      const td = el('td'); td.append(a);
      tr.append(el('td', '', name), el('td', '', String(lat)), el('td', '', String(lon)), td);
      return tr;
    }));
    info.textContent = `全${ports.length.toLocaleString('ja-JP')}件中 ${matched.length.toLocaleString('ja-JP')}件が該当（最大200件表示）／取得日：${index.portsRetrievedAt ?? index.retrievedAt}／出典：© OpenStreetMap contributors（ODbL 1.0）`;
    csvBtn.onclick = () => downloadCsv('marine-ports.csv', [
      ['出典', 'OpenStreetMap contributors（ODbL 1.0）'], ['取得日', index.portsRetrievedAt ?? index.retrievedAt],
      ['注意', '網羅性・所在地の都道府県・管理主体・漁港の種類は未確認。非公開の漁場位置や個人の操業位置は含みません'],
      ['漁港名', '緯度', '経度'],
      ...matched.map(([name, lat, lon]) => [name, String(lat), String(lon)]),
    ]);
  };
  const mapBox = el('div', 'card chart-card');
  const lhLabel = el('label', 'meta');
  const lhCheck = el('input'); lhCheck.type = 'checkbox';
  lhLabel.append(lhCheck, document.createTextNode(' 灯台（座標あり）も地図に重ねて表示する'));
  let lighthousePoints: Array<[string, number, number]> | null = null;
  const drawMap = (matched: PortRow[]) => {
    const W = 720, H = 520, lon0 = 122, lon1 = 146.5, lat0 = 23.5, lat1 = 46;
    const sx = (lon: number) => ((lon - lon0) / (lon1 - lon0)) * W;
    const sy = (lat: number) => H - ((lat - lat0) / (lat1 - lat0)) * H;
    const dots = matched.slice(0, 1000).map(([name, lat, lon]) => `<circle cx="${sx(lon).toFixed(1)}" cy="${sy(lat).toFixed(1)}" r="3" class="map-dot"><title>${name.replace(/[<>&"]/g, '')}（${lat}, ${lon}）</title></circle>`).join('');
    const lhDots = lhCheck.checked && lighthousePoints
      ? lighthousePoints.map(([name, lat, lon]) => `<path d="M${sx(lon).toFixed(1)},${(sy(lat) - 5).toFixed(1)} l4.5,8 h-9 z" class="map-lighthouse"><title>${name.replace(/[<>&"]/g, '')}（${lat}, ${lon}）</title></path>`).join('')
      : '';
    mapBox.innerHTML = `<h2>全国水産マップ（漁港の位置）</h2><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="漁港の全国分布図" class="chart map">${dots}${lhDots}</svg>`;
    const lhNote = lhCheck.checked
      ? (lighthousePoints ? `橙色の三角は灯台${lighthousePoints.length.toLocaleString('ja-JP')}件（座標ありのみ、出典：Wikidata（CC0 1.0）、網羅性・点灯状況は未確認）です。` : '灯台データを読み込み中です…')
      : '';
    mapBox.append(el('p', 'meta', `検索に一致した漁港${matched.length.toLocaleString('ja-JP')}件を緯度・経度で配置した分布図です（地図タイルは使わず、座標のみで描画）。点にカーソルを合わせると名称と座標を表示します。${lhNote}非公開の漁場位置や個人の操業位置は含みません。網羅性・管理主体・種類は未確認です。出典：© OpenStreetMap contributors（ODbL 1.0）／取得日：${index.portsRetrievedAt ?? index.retrievedAt}`));
  };
  const drawAll = () => { draw(); const q = search.value.trim(); drawMap(ports.filter((x) => !q || x[0].includes(q))); };
  search.removeEventListener('input', draw);
  search.addEventListener('input', drawAll);
  lhCheck.addEventListener('change', () => {
    if (lhCheck.checked && lighthousePoints === null) {
      drawAll();
      void (async () => {
        try {
          const res = await fetch('data/marine/lighthouses.json');
          if (!res.ok) throw new Error(String(res.status));
          const data = (await res.json()) as { items: LighthouseRow[] };
          lighthousePoints = data.items.filter((x): x is [string, number, number, string] => x[1] !== null && x[2] !== null)
            .map(([name, lat, lon]) => [name, lat, lon] as [string, number, number]);
        } catch { lighthousePoints = []; }
        drawAll();
      })();
    } else drawAll();
  });
  drawAll();
  const lighthouseSlot = el('div');
  page.append(search, info, csvBtn, lhLabel, mapBox, wrap, lighthouseSlot, sourceNote(index));
  void renderLighthousesInto(lighthouseSlot);
}


type LighthouseRow = [string, number | null, number | null, string];
async function renderLighthousesInto(slot: HTMLElement): Promise<void> {
  let data: { retrievedAt: string; count: number; withCoords: number; source: { name: string; url: string; license: string; note: string }; items: LighthouseRow[] };
  try {
    const res = await fetch('data/marine/lighthouses.json');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()) as typeof data;
  } catch { slot.append(el('p', 'meta', '灯台データを取得できませんでした（未取得）。')); return; }
  slot.append(el('h2', '', '灯台データベース（実データ）'),
    el('p', 'meta', `${data.source.name}／取得日：${data.retrievedAt}／利用条件：${data.source.license}。${data.source.note}`));
  const search = el('input', 'input'); search.placeholder = '灯台名で検索（例：犬吠埼）'; search.setAttribute('aria-label', '灯台名で検索');
  const info = el('p', 'meta');
  const csvBtn = el('button', 'button secondary', '灯台の検索結果をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['灯台名', '緯度', '経度', '詳細']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const draw = () => {
    const q = search.value.trim();
    const matched = data.items.filter((x) => !q || x[0].includes(q));
    tbody.replaceChildren(...matched.slice(0, 200).map(([name, lat, lon, qid]) => {
      const tr = el('tr');
      const a = el('a', '', '詳細を開く');
      a.href = `https://www.wikidata.org/wiki/${qid}`; a.target = '_blank'; a.rel = 'noopener noreferrer';
      const td = el('td'); td.append(a);
      tr.append(el('td', '', name), el('td', '', lat === null ? 'データなし' : String(lat)), el('td', '', lon === null ? 'データなし' : String(lon)), td);
      return tr;
    }));
    info.textContent = `全${data.count.toLocaleString('ja-JP')}件（座標あり${data.withCoords.toLocaleString('ja-JP')}件）中 ${matched.length.toLocaleString('ja-JP')}件が該当（最大200件表示）`;
    csvBtn.onclick = () => downloadCsv('marine-lighthouses.csv', [
      ['出典', `${data.source.name}（${data.source.license}）`], ['取得日', data.retrievedAt],
      ['注意', '網羅性・点灯状況・管理主体は未確認。座標がない項目は空欄です'],
      ['灯台名', '緯度', '経度'],
      ...matched.map(([name, lat, lon]) => [name, lat === null ? '' : String(lat), lon === null ? '' : String(lon)]),
    ]);
  };
  search.addEventListener('input', draw);
  draw();
  slot.append(search, info, csvBtn, wrap);
}

async function renderRegionsReal(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '地域別水産業情報（実データ）'), notice(),
    el('p', '', '都道府県を選ぶと、各統計系列で値のある最新年の値と、その年の全国順位（値の大きい順）・全国合計に占める割合を一覧表示します。系列ごとに最新年が異なります。割合の系列（単位が％）では全国合計比は意味を持たないため「データなし」とします。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  page.append(status);
  root.replaceChildren(page);
  let index: MarineIndex;
  try { index = await loadIndex(); } catch { status.textContent = '実データを取得できませんでした（未取得）。'; return; }
  status.remove();
  const prefSel = el('select', 'input'); prefSel.setAttribute('aria-label', '都道府県');
  index.prefectures.forEach((name, i) => { const o = el('option', '', name); o.value = String(i); prefSel.append(o); });
  const csvBtn = el('button', 'button secondary', '表示中をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['統計系列', '分類', '最新年', '値', '単位', '全国順位', '全国合計に占める割合', '対象期間']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const all = await Promise.all(index.series.map((m) => loadSeries(m)));
  const draw = () => {
    const i = Number(prefSel.value);
    const prefName = index.prefectures[i] ?? '';
    const rowsOut: string[][] = [];
    tbody.replaceChildren(...index.series.map((meta, k) => {
      const rows = all[k]?.rows ?? [];
      let latest: [number, number | null] = [meta.to, null];
      let latestRow: Array<number | null> = [];
      for (let r = rows.length - 1; r >= 0; r--) { const rv = rows[r]?.[1][i]; if (rv !== null && rv !== undefined) { latest = [rows[r]?.[0] ?? meta.to, rv]; latestRow = rows[r]?.[1] ?? []; break; } }
      const present = latestRow.filter((v): v is number => v !== null && v !== undefined);
      const rank = latest[1] === null ? null : present.filter((v) => v > (latest[1] as number)).length + 1;
      const total = present.reduce((a, b) => a + b, 0);
      const share = latest[1] !== null && meta.unit !== '%' && total !== 0 ? (latest[1] / total) * 100 : null;
      rowsOut.push([meta.name, meta.category, String(latest[0]), latest[1] === null ? '' : String(latest[1]), meta.unit,
        rank === null ? '' : `${rank}/${present.length}`, share === null ? '' : share.toFixed(2), `${meta.from}-${meta.to}`]);
      const tr = el('tr');
      tr.append(el('td', '', meta.name), el('td', '', meta.category), el('td', '', `${latest[0]}年`), el('td', '', fmt(latest[1])), el('td', '', meta.unit),
        el('td', '', rank === null ? 'データなし' : `${rank}位／${present.length}都道府県中`),
        el('td', '', share === null ? 'データなし' : `${share.toFixed(2)}%`),
        el('td', '', `${meta.from}〜${meta.to}年`));
      return tr;
    }));
    csvBtn.onclick = () => downloadCsv(`marine-region-${prefName}.csv`, [
      ['出典', index.sources.map((x) => `${x.name}（${x.license}）`).join(' / ')], ['取得日', index.retrievedAt], ['都道府県', prefName],
      ['統計系列', '分類', '最新年', '値', '単位', '全国順位（値のある都道府県中）', '全国合計に占める割合(%)', '対象期間'],
      ...rowsOut,
    ]);
  };
  prefSel.addEventListener('change', draw);
  draw();
  page.append(prefSel, csvBtn, wrap, sourceNote(index));
}

interface SpeciesGroup { id: string; title: string; unit: string; years: number[]; count: number; items: Array<{ name: string; values: Array<number | null> }> }
interface SpeciesData { retrievedAt: string; source: { name: string; url: string; license: string; note: string }; groups: SpeciesGroup[]; nationalIndicators: Array<{ name: string; unit: string; code: string; values: Array<[number, number | null]> }>; nationalSource: { name: string; url: string; license: string; note: string } }

async function renderSpecies(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '魚種別分析（実データ）'), notice(),
    el('p', '', '農林水産省「令和3年漁業・養殖業生産統計」の全国表です。魚種別・漁業種類別・養殖魚種別・内水面魚種別・部門別は2011〜2021年、主要魚種の累年表は1926〜2021年です。資源量の推定値ではなく、公表された生産量（実績）です。'));
  const status = el('p', 'meta', '魚種別データを読み込み中です…');
  page.append(status);
  root.replaceChildren(page);
  let data: SpeciesData;
  try {
    const res = await fetch('data/marine/species.json');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()) as SpeciesData;
  } catch { status.textContent = '魚種別データを取得できませんでした（未取得）。'; return; }
  status.remove();
  const controls = el('div', 'controls');
  const groupSel = el('select', 'input'); groupSel.setAttribute('aria-label', '表の種類');
  for (const g of data.groups) { const o = el('option', '', `${g.title}（${g.items.length}項目・${g.unit}）`); o.value = g.id; groupSel.append(o); }
  const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '年');
  const search = el('input', 'input'); search.placeholder = '魚種・項目名で検索（例：まぐろ）'; search.setAttribute('aria-label', '魚種・項目名で検索');
  const itemSel = el('select', 'input'); itemSel.setAttribute('aria-label', '推移を見る項目');
  controls.append(groupSel, yearSel, search, itemSel);
  const info = el('p', 'meta');
  const csvBtn = el('button', 'button secondary', '表示中をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['順位', '項目', '値', '単位', '年', '前年との増減率']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const trendTitle = el('h2', '', '項目別の推移');
  const trendSummary = el('div', 'card-grid');
  const chartSlot = el('div');
  const [trendTable, trendBody] = makeTable(['年', '値', '単位']);
  const trendWrap = el('div', 'table-wrap'); trendWrap.append(trendTable);
  const srcBox = el('div', 'card notice');
  srcBox.append(el('h3', '', '出典・取得日・利用条件'));
  for (const src of [data.source, data.nationalSource]) {
    const a = el('a', '', src.name); a.href = src.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const line = el('p', 'meta');
    line.append(a, document.createTextNode(`／取得日：${data.retrievedAt}／利用条件：${src.license}。${src.note}`));
    srcBox.append(line);
  }
  const natTitle = el('h2', '', '全国指標（統計ダッシュボード）');
  const [natTable, natBody] = makeTable(['指標', '最新年', '最新値', '単位', '対象期間', '値の件数']);
  const natWrap = el('div', 'table-wrap'); natWrap.append(natTable);
  natBody.replaceChildren(...data.nationalIndicators.map((n) => {
    const present = n.values.filter((v) => v[1] !== null);
    const latest = present[present.length - 1];
    const tr = el('tr');
    tr.append(el('td', '', n.name), el('td', '', latest ? `${latest[0]}年` : 'データなし'), el('td', '', latest ? fmt(latest[1]) : 'データなし'), el('td', '', n.unit),
      el('td', '', n.values.length ? `${n.values[0]?.[0]}〜${n.values[n.values.length - 1]?.[0]}年` : 'データなし'), el('td', '', `${present.length}件`));
    return tr;
  }));
  page.append(controls, info, csvBtn, wrap, trendTitle, trendSummary, chartSlot, trendWrap, natTitle, natWrap, srcBox);

  const draw = () => {
    const group = data.groups.find((g) => g.id === groupSel.value) ?? data.groups[0];
    if (!group) return;
    if (yearSel.dataset.group !== group.id) {
      yearSel.replaceChildren(...[...group.years].reverse().map((y) => { const o = el('option', '', `${y}年`); o.value = String(y); return o; }));
      yearSel.dataset.group = group.id;
      itemSel.replaceChildren(...group.items.map((it, i) => { const o = el('option', '', it.name); o.value = String(i); return o; }));
    }
    const yi = group.years.indexOf(Number(yearSel.value));
    const q = search.value.trim();
    const rows = group.items.map((it) => {
      const value = yi >= 0 ? (it.values[yi] ?? null) : null;
      const prev = yi > 0 ? (it.values[yi - 1] ?? null) : null;
      return { name: it.name, value, change: value !== null && prev !== null && prev !== 0 ? ((value - prev) / Math.abs(prev)) * 100 : null };
    }).filter((x) => !q || x.name.includes(q));
    const ranked = [...rows].filter((x) => x.value !== null).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
    const rankOf = new Map(ranked.map((x, i) => [x.name, i + 1]));
    const shown = [...rows].sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    tbody.replaceChildren(...shown.map((x) => {
      const tr = el('tr');
      tr.append(el('td', '', x.value === null ? '—' : String(rankOf.get(x.name) ?? '—')), el('td', '', x.name), el('td', '', fmt(x.value)), el('td', '', group.unit), el('td', '', `${group.years[yi]}年`), el('td', '', pct(x.change)));
      return tr;
    }));
    if (!shown.length) { const tr = el('tr'); const td = el('td', '', '該当する項目がありません。'); td.colSpan = 6; tr.append(td); tbody.append(tr); }
    info.textContent = `${group.title}／対象期間：${group.years[0]}〜${group.years[group.years.length - 1]}年／項目：${group.items.length}件／値の件数：${group.count.toLocaleString('ja-JP')}件／表示：${shown.length}項目（${group.years[yi]}年・値の大きい順）／取得日：${data.retrievedAt}`;
    csvBtn.onclick = () => downloadCsv(`marine-species-${group.id}-${group.years[yi]}.csv`, [
      ['出典', `${data.source.name}（${data.source.license}）`], ['取得日', data.retrievedAt], ['表', group.title], ['単位', group.unit], ['年', String(group.years[yi])],
      ['順位', '項目', '値', '前年との増減率(%)'],
      ...shown.map((x) => [x.value === null ? '' : String(rankOf.get(x.name) ?? ''), x.name, x.value === null ? '' : String(x.value), x.change === null ? '' : x.change.toFixed(2)]),
    ]);
    const item = group.items[Number(itemSel.value)] ?? group.items[0];
    if (item) {
      trendTitle.textContent = `${item.name}の推移：${group.title}`;
      const present = group.years.map((y, i) => [y, item.values[i] ?? null] as [number, number | null]).filter((x): x is [number, number] => x[1] !== null);
      const latestP = present[present.length - 1];
      const peakP = present.reduce<[number, number] | undefined>((best, x) => (!best || x[1] > best[1] ? x : best), undefined);
      const recent = present.slice(-5);
      const recentAvg = recent.length ? recent.reduce((a, x) => a + x[1], 0) / recent.length : null;
      const cards: Array<[string, string]> = [
        [latestP ? `${fmt(latestP[1])}${group.unit}` : 'データなし', latestP ? `最新値（${latestP[0]}年）` : '最新値'],
        [peakP ? `${fmt(peakP[1])}${group.unit}` : 'データなし', peakP ? `ピーク（${peakP[0]}年）` : 'ピーク'],
        [latestP && peakP && peakP[1] !== 0 ? `${((latestP[1] / peakP[1]) * 100).toFixed(1)}%` : 'データなし', '最新値のピーク比'],
        [recentAvg === null ? 'データなし' : `${fmt(Math.round(recentAvg * 10) / 10)}${group.unit}`, `直近${recent.length}件の平均（値のある年のみ・補間なし）`],
      ];
      trendSummary.replaceChildren(...cards.map(([value, label]) => {
        const card = el('article', 'card stat-card');
        card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
        return card;
      }));
      chartSlot.replaceChildren(trendChart(group.years.map((y, i) => [y, [item.values[i] ?? null]] as [number, Array<number | null>]), 0, group.unit));
      trendBody.replaceChildren(...group.years.map((y, i) => {
        const tr = el('tr');
        tr.append(el('td', '', `${y}年`), el('td', '', fmt(item.values[i] ?? null)), el('td', '', group.unit));
        return tr;
      }));
    }
  };
  groupSel.addEventListener('change', draw);
  yearSel.addEventListener('change', draw);
  search.addEventListener('input', draw);
  itemSel.addEventListener('change', draw);
  draw();
}

const AGGREGATE_RE = /(合計|小計|総生産量|／計$|^計$)/;
function radarClass(change: number | null): string {
  if (change === null) return 'データなし';
  if (change >= 20) return '増加';
  if (change >= 5) return '増加傾向';
  if (change > -5) return '横ばい';
  if (change > -20) return '減少傾向';
  return '減少';
}

async function renderRadar(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '資源レーダー（生産量の変化・実データ）'), notice(),
    el('p', '', '魚種・品目ごとの公表生産量（実績）の変化を機械的に区分して一覧するページです。これは資源量の推定や公式の資源評価ではなく、生産量が増えた／減ったという事実の整理です。資源の状態は水産研究・教育機構等の公式の資源評価で確認してください。'));
  const status = el('p', 'meta', '魚種別データを読み込み中です…');
  page.append(status);
  root.replaceChildren(page);
  let data: SpeciesData;
  try {
    const res = await fetch('data/marine/species.json');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()) as SpeciesData;
  } catch { status.textContent = '魚種別データを取得できませんでした（未取得）。'; return; }
  status.remove();
  const controls = el('div', 'controls');
  const groupSel = el('select', 'input'); groupSel.setAttribute('aria-label', '表の種類');
  for (const g of data.groups) { const o = el('option', '', `${g.title}（${g.items.length}項目・${g.unit}）`); o.value = g.id; groupSel.append(o); }
  const horizonSel = el('select', 'input'); horizonSel.setAttribute('aria-label', '比較する期間');
  for (const [v, label] of [['1', '前年と比較'], ['5', '5年前と比較'], ['10', '10年前と比較']] as Array<[string, string]>) {
    const o = el('option', '', label); o.value = v; horizonSel.append(o);
  }
  horizonSel.value = '10';
  const sortSel = el('select', 'input'); sortSel.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['changeAsc', '減少率の大きい順'], ['changeDesc', '増加率の大きい順'], ['valueDesc', '最新値の大きい順']] as Array<[string, string]>) {
    const o = el('option', '', label); o.value = v; sortSel.append(o);
  }
  const search = el('input', 'input'); search.placeholder = '魚種・項目名で検索（例：いわし）'; search.setAttribute('aria-label', '魚種・項目名で検索');
  const aggLabel = el('label', 'meta');
  const aggCheck = el('input'); aggCheck.type = 'checkbox'; aggCheck.checked = true;
  aggLabel.append(aggCheck, document.createTextNode(' 合計・小計などの集計項目を除く'));
  controls.append(groupSel, horizonSel, sortSel, search);
  const info = el('p', 'meta');
  const summary = el('div', 'card-grid');
  const csvBtn = el('button', 'button secondary', '表示中をCSVで保存（出典付き）'); csvBtn.type = 'button';
  const [table, tbody] = makeTable(['項目', '区分', '最新年', '最新値', '比較年', '比較値', '増減率', 'ピーク年', 'ピーク値', 'ピーク比']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const srcBox = el('div', 'card notice');
  srcBox.append(el('h3', '', '出典・取得日・利用条件・区分の定義'));
  const a = el('a', '', data.source.name); a.href = data.source.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  const line = el('p', 'meta');
  line.append(a, document.createTextNode(`／取得日：${data.retrievedAt}／利用条件：${data.source.license}。${data.source.note}`));
  srcBox.append(line, el('p', 'meta', '区分の定義（増減率による機械的区分）：+20%以上「増加」、+5%以上「増加傾向」、-5%超〜+5%未満「横ばい」、-20%超〜-5%以下「減少傾向」、-20%以下「減少」。比較年の値がない項目は「データなし」とし、補間しません。生産量の変化は資源量の変化と同義ではありません（漁獲努力・規制・需要等でも変わります）。'));
  page.append(controls, aggLabel, info, summary, csvBtn, wrap, srcBox);

  const draw = () => {
    const group = data.groups.find((g) => g.id === groupSel.value) ?? data.groups[0];
    if (!group) return;
    const horizon = Number(horizonSel.value);
    const q = search.value.trim();
    const rows = group.items
      .filter((it) => !aggCheck.checked || !AGGREGATE_RE.test(it.name))
      .filter((it) => !q || it.name.includes(q))
      .map((it) => {
        let latestIdx = -1;
        for (let i = it.values.length - 1; i >= 0; i--) { if (it.values[i] !== null && it.values[i] !== undefined) { latestIdx = i; break; } }
        const latestYear = latestIdx >= 0 ? (group.years[latestIdx] ?? null) : null;
        const latest = latestIdx >= 0 ? (it.values[latestIdx] ?? null) : null;
        const cmpYear = latestYear === null ? null : latestYear - horizon;
        const cmpIdx = cmpYear === null ? -1 : group.years.indexOf(cmpYear);
        const cmp = cmpIdx >= 0 ? (it.values[cmpIdx] ?? null) : null;
        const change = latest !== null && cmp !== null && cmp !== 0 ? ((latest - cmp) / Math.abs(cmp)) * 100 : null;
        let peakIdx = -1;
        it.values.forEach((v, i) => { if (v !== null && (peakIdx < 0 || v > (it.values[peakIdx] ?? -Infinity))) peakIdx = i; });
        const peak = peakIdx >= 0 ? (it.values[peakIdx] ?? null) : null;
        return {
          name: it.name, cls: radarClass(change), latestYear, latest, cmpYear: cmp === null ? null : cmpYear, cmp, change,
          peakYear: peakIdx >= 0 ? (group.years[peakIdx] ?? null) : null, peak,
          peakRatio: latest !== null && peak !== null && peak !== 0 ? (latest / peak) * 100 : null,
        };
      });
    const counts = new Map<string, number>();
    for (const r of rows) counts.set(r.cls, (counts.get(r.cls) ?? 0) + 1);
    summary.replaceChildren(...['増加', '増加傾向', '横ばい', '減少傾向', '減少', 'データなし'].map((cls) => {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', `${counts.get(cls) ?? 0}項目`), el('p', 'stat-label', cls));
      return card;
    }));
    const shown = [...rows].sort((x, y) => {
      if (sortSel.value === 'changeDesc') return (y.change ?? -Infinity) - (x.change ?? -Infinity);
      if (sortSel.value === 'valueDesc') return (y.latest ?? -Infinity) - (x.latest ?? -Infinity);
      return (x.change ?? Infinity) - (y.change ?? Infinity);
    });
    tbody.replaceChildren(...shown.map((r) => {
      const tr = el('tr');
      tr.append(el('td', '', r.name), el('td', '', r.cls),
        el('td', '', r.latestYear === null ? 'データなし' : `${r.latestYear}年`), el('td', '', r.latest === null ? 'データなし' : `${fmt(r.latest)}${group.unit}`),
        el('td', '', r.cmpYear === null ? 'データなし' : `${r.cmpYear}年`), el('td', '', r.cmp === null ? 'データなし' : `${fmt(r.cmp)}${group.unit}`),
        el('td', '', pct(r.change)),
        el('td', '', r.peakYear === null ? 'データなし' : `${r.peakYear}年`), el('td', '', r.peak === null ? 'データなし' : `${fmt(r.peak)}${group.unit}`),
        el('td', '', r.peakRatio === null ? 'データなし' : `${r.peakRatio.toFixed(1)}%`));
      return tr;
    }));
    if (!shown.length) { const tr = el('tr'); const td = el('td', '', '該当する項目がありません。'); td.colSpan = 10; tr.append(td); tbody.append(tr); }
    info.textContent = `${group.title}／表示：${shown.length}項目／比較：最新年と${horizon}年前（比較年の値がない項目はデータなし）／単位：${group.unit}／取得日：${data.retrievedAt}`;
    csvBtn.onclick = () => downloadCsv(`marine-radar-${group.id}-${horizon}y.csv`, [
      ['出典', `${data.source.name}（${data.source.license}）`], ['取得日', data.retrievedAt], ['表', group.title], ['単位', group.unit],
      ['注意', '生産量の変化の機械的区分であり、資源量の推定・公式の資源評価ではありません'],
      ['項目', '区分', '最新年', '最新値', '比較年', '比較値', '増減率(%)', 'ピーク年', 'ピーク値', 'ピーク比(%)'],
      ...shown.map((r) => [r.name, r.cls, r.latestYear === null ? '' : String(r.latestYear), r.latest === null ? '' : String(r.latest),
        r.cmpYear === null ? '' : String(r.cmpYear), r.cmp === null ? '' : String(r.cmp), r.change === null ? '' : r.change.toFixed(2),
        r.peakYear === null ? '' : String(r.peakYear), r.peak === null ? '' : String(r.peak), r.peakRatio === null ? '' : r.peakRatio.toFixed(1)]),
    ]);
  };
  groupSel.addEventListener('change', draw);
  horizonSel.addEventListener('change', draw);
  sortSel.addEventListener('change', draw);
  search.addEventListener('input', draw);
  aggCheck.addEventListener('change', draw);
  draw();
}


interface CatalogData { retrievedAt: string; count: number; source: { name: string; url: string; license: string; note: string }; items: Array<{ title: string; org: string; modified: string; resources: number; url: string }> }

async function renderCatalogInto(slot: HTMLElement): Promise<void> {
  let data: CatalogData;
  try {
    const res = await fetch('data/marine/catalog.json');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()) as CatalogData;
  } catch { slot.append(el('p', 'meta', 'カタログデータを取得できませんでした（未取得）。')); return; }
  slot.append(el('h2', '', '漁業・水産関連データセットカタログ（実データ）'),
    el('p', 'meta', `${data.source.name}／取得日：${data.retrievedAt}／${data.source.license}。${data.source.note}`));
  const search = el('input', 'input'); search.placeholder = 'データセット名・提供機関で検索'; search.setAttribute('aria-label', 'データセット名・提供機関で検索');
  const info = el('p', 'meta');
  const [table, tbody] = makeTable(['データセット名', '提供機関', '更新日', 'リソース数', '公式ページ']);
  const wrap = el('div', 'table-wrap'); wrap.append(table);
  const draw = () => {
    const q = search.value.trim();
    const matched = data.items.filter((x) => !q || x.title.includes(q) || x.org.includes(q));
    tbody.replaceChildren(...matched.slice(0, 100).map((x) => {
      const tr = el('tr');
      const a = el('a', '', '開く'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      const td = el('td'); td.append(a);
      tr.append(el('td', '', x.title), el('td', '', x.org || 'データなし'), el('td', '', x.modified || 'データなし'), el('td', '', String(x.resources)), td);
      return tr;
    }));
    info.textContent = `全${data.count}件中 ${matched.length}件が該当（最大100件表示）`;
  };
  search.addEventListener('input', draw);
  draw();
  slot.append(search, info, wrap);
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本の水産業を、データでつなぐ'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['実データ（都道府県別統計・漁港）', '統計29系列・値26,116件と漁港598件を検索・絞り込み', '#/data'],
    ['魚種別分析（実データ）', '魚種別・漁業種類別・養殖魚種別の全国生産量（2011〜2021年、累年は1926年〜）', '#/species'],
    ['資源レーダー（生産量の変化）', '魚種・品目ごとの生産量の増減を機械的に区分（資源評価ではありません）', '#/radar'],
    ['全国漁業統計', '漁獲量・生産額・就業者数', '#/fisheries'],
    ['養殖業分析', '品目別養殖生産と技術', '#/aquaculture'],
    ['水産資源モニター', '資源評価と漁獲動向', '#/resources'],
    ['漁港・灯台データベース・全国水産マップ', '漁港598件の検索と全国分布図、灯台248件', '#/ports'],
    ['海洋環境分析', '海水温と水産業の関係', '#/environment'],
    ['地域別水産業情報', '47都道府県の水産業', '#/regions'],
    ['ブックマーク', '魚種・漁港を保存（このブラウザ内）', '#/bookmarks'],
    ['AI水産相談', '調査の確認項目の整理補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', '公開範囲と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid, relatedProjects());
  root.replaceChildren(page);
}

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      const info = CATEGORY_INFO[item];
      if (info) {
        const link = el('a', 'button secondary', '公式ページを開く');
        link.href = info.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
        card.append(el('h3', '', item), el('p', '', info.summary),
          el('p', 'meta', `出典：${info.source}／確認日：2026-12-20／確認状態：公式情報で確認`), link);
      } else {
        card.append(el('h3', '', item), el('p', '', '公式情報で確認できる内容がまだありません。'));
      }
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別水産業情報'), notice(),
    el('p', '', '地域別の統計は公開データが存在する場合に表示し、欠損を架空の値で埋めません。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '都道府県別の実データは「実データ」ページで確認できます。'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。'));
  const key = 'japan-marine-intelligence:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '魚種・漁港の名称';
  const kind = el('select', 'input');
  for (const k of ['魚種', '養殖品目', '漁港', '水産資源', '海洋環境', 'その他']) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AI水産相談'), notice(),
    el('p', '', 'AIは漁業・養殖の安全性や収益性を保証しません。重要な判断は公的機関や専門家の情報を優先してください。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：地域別の養殖業を比較したい）';
  input.setAttribute('aria-label', '水産の相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：対象魚種・地域、統計の出典と対象期間、実測・推計・予測の区分、資源評価の公表機関、更新日。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、調査の補助に使えます。データがない場合は推測で補わせないでください。'),
      el('p', '', `次の水産業に関する相談について、確認項目と調査の整理だけを行ってください。出典のない数値を生成せず、データがない場合はその旨を明示してください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '実データ：総務省統計局 統計ダッシュボード WebAPI（公共データ利用規約PDL1.0・出典表示、2026-12-20取得、都道府県別29系列・値26,116件と全国指標2件）、農林水産省「令和3年漁業・養殖業生産統計」（政府標準利用規約第2.0版、魚種別等6表・195項目・値3,198件）、OpenStreetMap（ODbL 1.0・© OpenStreetMap contributors、漁港598件・2026-12-21再取得）、Wikidata（CC0 1.0、灯台248件・2026-12-21取得）、e-Govデータポータルのカタログメタデータ278件（2026-12-21再取得）。その他の情報源は利用規約を確認し、無断スクレイピングはしません。'),
    sourceCards());
  const catalogSlot = el('div');
  page.append(catalogSlot, relatedProjects());
  root.replaceChildren(page);
  void renderCatalogInto(catalogSlot);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '個人の操業位置や非公開の漁場情報を収集・公開しません。事業者の営業秘密を公開しません。'),
    el('p', '', 'AIの資源評価や将来予測を公式な判断と誤認させないよう、区分を明示します。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/species')) void renderSpecies();
  else if (hash.startsWith('#/radar')) void renderRadar();
  else if (hash.startsWith('#/data')) void renderStats('実データ：都道府県別水産統計');
  else if (hash.startsWith('#/fisheries')) void renderStats('全国漁業統計（実データ）', '漁獲量');
  else if (hash.startsWith('#/aquaculture')) void renderStats('養殖業分析（実データ）', '養殖');
  else if (hash.startsWith('#/resources')) categorySearch('水産資源モニター', '資源量の推定値と実測値を混同しません。', RESOURCES, '資源で検索（例：TAC）');
  else if (hash.startsWith('#/ports')) void renderPortsReal();
  else if (hash.startsWith('#/environment')) categorySearch('海洋環境分析', '環境データは水産業への影響という観点で分析します。', ENVIRONMENT, '海洋環境で検索（例：海水温）');
  else if (hash.startsWith('#/regions')) void renderRegionsReal();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
