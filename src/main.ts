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

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本の水産業を、データでつなぐ'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['全国漁業統計', '漁獲量・生産額・就業者数', '#/fisheries'],
    ['養殖業分析', '品目別養殖生産と技術', '#/aquaculture'],
    ['水産資源モニター', '資源評価と漁獲動向', '#/resources'],
    ['漁港データベース', '全国の漁港公開情報', '#/ports'],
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
  page.append(grid);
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
      card.append(el('h3', '', item), el('p', '', '統計・公開情報：未取得（公式情報で確認）'),
        el('p', 'meta', '対象期間・単位・出典・更新日：未確認。古いデータを最新情報として表示しません。'));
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
      card.append(el('h3', '', pref), el('p', '', '漁業・養殖業情報：未取得（公式統計で確認）'));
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
    el('p', '', '水産庁、農林水産省、e-Stat、気象庁、水産研究・教育機構の公開情報を優先して調査します。利用規約を確認し、無断スクレイピングはしません。'),
    sourceCards());
  root.replaceChildren(page);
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
  if (hash.startsWith('#/fisheries')) categorySearch('全国漁業統計', '統計値には対象期間、単位、出典、更新日を表示します。', FISHERIES, '統計で検索（例：漁獲量）');
  else if (hash.startsWith('#/aquaculture')) categorySearch('養殖業分析', '養殖適地の分析は参考情報とし、操業や施設設置の許可・安全性を保証しません。', AQUACULTURE, '養殖品目で検索（例：ブリ）');
  else if (hash.startsWith('#/resources')) categorySearch('水産資源モニター', '資源量の推定値と実測値を混同しません。', RESOURCES, '資源で検索（例：TAC）');
  else if (hash.startsWith('#/ports')) categorySearch('漁港データベース', '漁港の公開情報を管理し、公式情報へのリンクを付けます。', PORTS, '漁港で検索（例：管理）');
  else if (hash.startsWith('#/environment')) categorySearch('海洋環境分析', '環境データは水産業への影響という観点で分析します。', ENVIRONMENT, '海洋環境で検索（例：海水温）');
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
