/* Общее для браузерных проверок всех сайтов: сервер, вымышленные файлы, подставной Firebase. Данные вымышленные.
   Сайты лежат рядом, папка к папке, как на рабочем адресе: «Главная» — в корне, остальные — в /gen_menu_kerege/, /camp_turan/, /meals/, /sverka_report/.
   Его берут и проверки «Генерации Меню» и «Подсчёта заявок»: ../../eldarbaltabaev-lab.github.io/tests/lib.js */
const http = require('http'),
  fs = require('fs'),
  path = require('path'),
  { chromium } = require('playwright');
const H = path.join(__dirname, '../../'),
  XLP = ['camp_turan', 'gen_menu_kerege'].map((x) => H + x + '/lib/xlsx-0.20.3.full.min.js').find((f) => fs.existsSync(f)),
  XL = require(XLP);
const EXCELJS = [H + 'ADR_TURAN/lib/exceljs-4.4.0.min.js'].find((f) => fs.existsSync(f)); // нет рядом — грузится из интернета, как на сайте
const NEW = {
  '/gen_menu_kerege/': H + 'gen_menu_kerege/',
  '/camp_turan/': H + 'camp_turan/',
  '/meals/': H + 'meals/',
  '/sverka_report/': H + 'sverka_report/',
  '/': H + 'eldarbaltabaev-lab.github.io/',
};
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
exports.serve = (map) =>
  new Promise((ok) => {
    const s = http
      .createServer((q, r) => {
        const u = decodeURIComponent(q.url.split('?')[0]),
          k = Object.keys(map).find((x) => u.startsWith(x));
        let f = path.join(map[k], u.slice(k.length) || 'index.html');
        if (f.endsWith('/')) f += 'index.html';
        fs.readFile(f, (e, d) => {
          r.writeHead(e ? 404 : 200, { 'content-type': (T[path.extname(f)] || 'text/plain') + ';charset=utf-8', 'cache-control': 'no-store' });
          r.end(d || '');
        });
      })
      .listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() }));
  });
exports.NEW = NEW;
exports.XL = XL;
exports.ROOT = H;
const book = (o) => {
  const wb = XL.utils.book_new();
  for (const k in o) XL.utils.book_append_sheet(wb, XL.utils.aoa_to_sheet(o[k]), k);
  return Buffer.from(XL.write(wb, { type: 'array', bookType: 'xlsx' }));
};
const X = (name, buffer) => ({ name, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer });
exports.book = book;
exports.X = X;
// ── вымышленное меню ──
let D7 = [7, 8, 9, 10, 11, 12, 13].map((d) => Date.UTC(2026, 11, d) / 864e5 + 25569);
const rep = (a) => D7.map((_, i) => a[i % a.length]);
const sheet = (t, m, L) => [
  [t],
  ['', '', ...D7],
  [m[0]],
  ...L.b.map((a, i) => ['', 'Блюдо ' + (i + 1), ...rep(a)]),
  [m[1]],
  ...L.l.map((a, i) => ['', 'Блюдо ' + (i + 1), ...rep(a)]),
  [m[2]],
  ...L.d.map((a, i) => ['', 'Блюдо ' + (i + 1), ...rep(a)]),
];
const menu = () =>
  X(
    'Меню_вымышленное.xlsx',
    book({
      '1 нед рус': sheet('1 НЕДЕЛЯ', ['ЗАВТРАК', 'ОБЕД', 'УЖИН'], {
        b: [
          ['Каша овсяная', 'Каша рисовая'],
          ['Омлет', 'Сырники'],
          ['Чай', 'Кофе'],
        ],
        l: [['Борщ', 'Солянка'], ['Плов с говядиной', 'Гуляш'], ['Салат из капусты', 'Винегрет'], ['Компот']],
        d: [['Рыба запечённая', 'Котлета куриная'], ['Гречка', 'Макароны'], ['Кисель']],
      }),
      '1 нед каз': sheet('1 АПТА', ['ЗАВТРАК', 'ОБЕД', 'УЖИН'], {
        b: [
          ['Сұлы ботқасы', 'Күріш ботқасы'],
          ['Омлет', 'Сүзбе құймақ'],
          ['Шәй', 'Кофе'],
        ],
        l: [['Борщ', 'Солянка'], ['Сиыр етінен палау', 'Гуляш'], ['Қырыққабат салаты', 'Винегрет'], ['Компот']],
        d: [['Пісірілген балық', 'Тауық котлеті'], ['Қарақұмық', 'Макарон'], ['Кисель']],
      }),
      '1 нед анг': sheet('WEEK 1', ['BREAKFAST', 'LUNCH', 'DINNER'], {
        b: [
          ['Oatmeal', 'Rice porridge'],
          ['Omelette', 'Cottage cheese pancakes'],
          ['Tea', 'Coffee'],
        ],
        l: [['Borscht', 'Solyanka'], ['Beef pilaf', 'Goulash'], ['Cabbage salad', 'Vinaigrette'], ['Fruit drink']],
        d: [['Baked fish', 'Chicken cutlet'], ['Buckwheat', 'Pasta'], ['Kissel']],
      }),
    }),
  );
exports.MENU = menu();
// то же меню на неделю, которая начинается с понедельника mon (Date)
exports.menuFrom = (mon) => {
  const was = D7;
  D7 = [0, 1, 2, 3, 4, 5, 6].map((i) => Date.UTC(mon.getFullYear(), mon.getMonth(), mon.getDate() + i) / 864e5 + 25569);
  try {
    return menu();
  } finally {
    D7 = was;
  }
};
// ── вымышленные заявки ──
const F = ['Тестов', 'Примеров', 'Образцов', 'Пробный', 'Шаблонов', 'Макетов', 'Черновик', 'Моделов', 'Эскизов', 'Копиев', 'Формин', 'Рисунков'],
  G = ['Иван', 'Марат', 'Ольга', 'Дана', 'Руслан', 'Сауле'],
  C = ['ТОО Пример Сервис', 'ТОО Образец Строй', 'ТОО Демо Кетеринг'];
const req = (loc, a, n, o) => [
  ['Заявка на питание'],
  ['НАЗВАНИЕ ОБЪЕКТА: ' + loc],
  ['Представитель клиента', '', a],
  ['Дата', '', '17.12.2026'],
  [],
  [],
  [],
  [],
  ['№', 'Прим.', 'Ф.И.О. / Name & Surname', 'Табельный', 'Должность', 'Подпись', 'Компания / Company'],
  ...Array.from({ length: n }, (_, i) => [
    i + 1,
    i % 6 === 5 ? 'Ланч бокс' : '',
    F[(i + o) % 12] + ' ' + G[(i * 5 + o) % 6],
    i % 4 ? '' : 555000 + o * 100 + i,
    'Рабочий',
    '',
    C[(i + o) % 3],
  ]),
];
exports.REQ = [
  X('Заявка_АБК.xlsx', book({ День: req('АБК', 'Адресатор Первый', 24, 0), Ночь: req('АБК', 'Адресатор Первый', 9, 5) })),
  X('Заявка_ММА.xlsx', book({ День: req('ММА', 'Адресатор Второй', 17, 3), Ночь: req('ММА', 'Адресатор Второй', 6, 7) })),
  X('Заявка_ОХД.xlsx', book({ День: req('ОКСИДНЫЙ цех', 'Адресатор Третий', 11, 8) })),
];
exports.TURN = X(
  'Meals_report.xlsx',
  book({
    Report: [
      ['Meals report by company'],
      ['From 12/17/2026 00:00 to 12/17/2026 23:59'],
      ['№', 'Full Name', 'Personnel Number', 'Organization', 'Date', '1.Breakfast', '', '2.Lunch', '', '3.Night Dinner', ''],
      [1, 'Testov Ivan', 0, 'ТОО Пример', '12/17/2026', '07:10', 'Turan Canteen Tripod 1', '12:40', 'Turan Canteen Tripod 1', '', ''],
      [2, 'Primerov Marat', 555004, 'ТОО Пример', '12/17/2026', '', '', '12:50', 'Tripod_1 Canteen_Kerege', '', ''],
      [3, 'Obraztsov Oleg', 555500, 'ТОО Пример', '12/17/2026', '', '', '', '', '01:15', 'Turan Canteen Tripod 2'],
    ],
  }),
);
// ── вымышленные отчёты питания ──
const N = ['Aidar Testov', 'Marat Primerov', 'Olga Obraztsova', 'Ruslan Probnyi', 'Dana Uchebnaya', 'Timur Shablonov', 'Saule Maketova', 'Ivan Chernovik'],
  CO = [
    ['TOO PRIMER SERVICE', '03-1-02-00001-26'],
    ['TOO OBRAZETS STROY', '03-1-02-00002-26'],
  ];
exports.DAY = (d, bad) => {
  const dt = `0${d}.12.2026`,
    R = [],
    Q = [];
  N.forEach((n, i) => {
    const c = [...CO[i % 2]];
    if (bad && i === 1) c[1] = '03-1-02-00002-25';
    if (i % 3 === 2) Q.push([n, c[0], c[1], dt, '07:10', '12:20', '18:30']);
    else R.push([n, c[0], c[1], dt, i === 5 ? (bad ? 4 : 3) : 3, i === 5 && !bad ? 0 : 1, i === 5 ? 1 : 0, 1, 1, 0]);
  });
  const tot = (L, w) => {
      const o = [];
      for (let j = 4; j < w; j++) o.push(L.reduce((a, r) => a + (typeof r[j] === 'number' ? r[j] : r[j] ? 1 : 0), 0));
      return o;
    },
    wrap = (H, L) => {
      const A = [H];
      [...new Set(L.map((r) => r[1]))].forEach((c) => {
        const g = L.filter((r) => r[1] === c);
        A.push(...g, [c, 'Total', null, null, ...tot(g, H.length)]);
      });
      A.push([null, 'Grand Total', null, null, ...tot(L, H.length)]);
      return A;
    };
  return [
    X(
      `Record_0${d}.12.2026.xlsx`,
      book({
        Details: wrap(
          [
            'Person Name',
            'Organization',
            'Cost Code',
            'Date',
            'Nb Meals',
            '1 - BREAKFAST',
            '5 - BREAKFAST (TAKE AWAY)',
            '2 - LUNCH',
            '3 - DINNER',
            '9 - PACKED MEALS',
          ],
          R,
        ),
      }),
    ),
    X(`Report_0${d}.12.2026.xlsx`, book({ Report: wrap(['Full Name', 'Organization', 'Cost Code', 'Date', '1.Breakfast', '2.Lunch', '3.Dinner'], Q) })),
  ];
};
const FAKE = {
  app: 'export const initializeApp=()=>({})',
  auth: 'const g=()=>{const m=localStorage.getItem("demo-user");return m?{uid:"u-"+m,email:m}:null};const a={currentUser:g()};let cb;export const getAuth=()=>a;export const onAuthStateChanged=(x,f)=>{cb=f;setTimeout(()=>f(a.currentUser),50)};export const signInWithEmailAndPassword=async(x,e)=>{localStorage.setItem("demo-user",e);a.currentUser=g();cb(a.currentUser)};export const signOut=async()=>{localStorage.removeItem("demo-user");a.currentUser=null;cb(null)};',
  firestore: `const L=()=>JSON.parse(localStorage.getItem('demo-db')||'{}'),W=(o)=>localStorage.setItem('demo-db',JSON.stringify(o));const K=(...a)=>a.slice(1).join('/');export const getFirestore=()=>({});export const doc=K,collection=K;export const serverTimestamp=()=>0;export const setDoc=async(k,v)=>{const o=L();o[k]=v;W(o)};export const getDoc=async(k)=>({exists:()=>k in L(),data:()=>L()[k]});export const getDocs=async(k)=>Object.entries(L()).filter(([x])=>x.startsWith(k+'/')).map(([x,v])=>({id:x.split('/').pop(),data:()=>v}));`,
};
// почты «Проверки отчётов» берутся из самого сайта, здесь они не записаны
const page = H + 'meals/index.html',
  access = fs.existsSync(page) ? fs.readFileSync(page, 'utf8') : '';
exports.mail = Object.fromEntries(['perm', 'kerege', 'turan'].map((id) => [id, (new RegExp(`'([^']+)':\\['${id}'\\]`).exec(access) || [])[1]]));
exports.refDb = JSON.stringify(
  Object.fromEntries(Object.entries(exports.mail).map(([id, m]) => [`users/u-${m}/settings/ref_${id}`, { list: CO.map(([o, c]) => ({ o, c })) }])),
);
exports.ctx = async (b, o = {}) => {
  const c = await b.newContext({ viewport: { width: 1280, height: 860 }, colorScheme: 'light', reducedMotion: 'reduce', acceptDownloads: true, ...o });
  c.er = [];
  await c.addInitScript(() => {
    try {
      if (localStorage.getItem('menu_dict_login') === null) localStorage.setItem('menu_dict_login', '1');
    } catch (e) {
      /* чужая страница */
    }
  });
  c.on('page', (p) => {
    p.on('pageerror', (e) => c.er.push(p.url().replace(/^.*?\d+\//, '/') + ': ' + e.message));
    p.on('dialog', (d) => d.accept());
  });
  await c.route(/firestore\.googleapis|identitytoolkit|securetoken|firebaseio|translate\.googleapis|mymemory/, (r) => r.abort());
  await c.route('https://www.gstatic.com/firebasejs/**', (r) =>
    r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: FAKE[/firebase-(\w+)\.js/.exec(r.request().url())[1]] }),
  );
  await c.route(/^https:.*xlsx.*\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(XLP) }));
  if (EXCELJS) await c.route('https://cdn.jsdelivr.net/**', (r) => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(EXCELJS) }));
  return c;
};
exports.launch = () => chromium.launch();
// счёт проверок и итог; код выхода 1, если что-то не прошло
exports.score = (name) => {
  let ok = 0,
    bad = 0;
  const t = (n, v, x) => {
    v ? ok++ : bad++;
    if (!v) console.log('  ✗', n, x === undefined ? '' : JSON.stringify(x));
  };
  t.done = (e) => {
    if (e) {
      bad++;
      console.log('  СБОЙ', String(e.message || e).slice(0, 700));
    }
    console.log(`${name}: прошло ${ok}, не прошло ${bad}`);
    process.exit(bad ? 1 : 0);
  };
  return t;
};
