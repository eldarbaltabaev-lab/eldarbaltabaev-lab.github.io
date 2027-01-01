/* Иконки вкладок: свои у каждого сайта, меняются вместе со стилем, есть запасные. Запуск: node tests/icons.e2e.js */
const fs = require('fs'),
  L = require('./lib.js'),
  t = L.score('иконки вкладок'),
  is = (c, n, x) => t(n, c, x);
const P = {
    '/': '',
    '/gen_menu_kerege/': 'menu',
    '/camp_turan/': 'count',
    '/camp_turan/page2.html': 'count',
    '/camp_turan/page3.html': 'count',
    '/camp_turan/page4.html': 'count',
    '/meals/': 'check',
    '/sverka_report/': 'sverka',
  },
  ST = ['strict', 'sea', 'aurora'];
(async () => {
  const s = await L.serve(L.NEW),
    O = s.url,
    b = await L.launch(),
    c = await b.newContext();
  await c.route(
    (u) => !u.href.startsWith(O) && !u.href.startsWith('data:'),
    (r) => r.abort(),
  );
  const links = (p) =>
    p.evaluate(() =>
      [...document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]')].map((l) => ({ rel: l.rel, href: l.href, s: l.getAttribute('sizes') })),
    );
  const size = (p, h) =>
    p.evaluate(
      (h) =>
        new Promise((r) => {
          const i = new Image();
          i.onload = () => r(i.naturalWidth);
          i.onerror = () => r(0);
          i.src = h;
        }),
      h,
    );
  const good = async (p, site, st, n) => {
    const l = await links(p);
    if (!site) {
      is(l.length === 1 && l[0].href.startsWith('data:image/svg'), n + ' домик', JSON.stringify(l).slice(0, 200));
      is((await size(p, l[0].href)) > 0, n + ' домик рисуется');
      return;
    }
    is(l.length === 4, n + ' четыре ссылки', l.length);
    is(
      l.every((x) => x.href.includes(`/common/icons/${site}-${st}-`)),
      n + ' тот стиль',
      JSON.stringify(l),
    );
    for (const x of l) is((await size(p, x.href)) === +x.href.match(/-(\d+)\.png/)[1], n + ' размер ' + x.href);
  };
  await Promise.all(
    Object.entries(P).map(async ([u, site]) => {
      const c = await b.newContext();
      await c.route(
        (x) => !x.href.startsWith(O) && !x.href.startsWith('data:'),
        (r) => r.abort(),
      );
      const p = await c.newPage(),
        er = [];
      p.on('pageerror', (e) => er.push(e.message));
      await p.goto(O + u, { waitUntil: 'domcontentloaded' });
      await good(p, site, 'strict', u + ' первый вход');
      for (const st of ['sea', 'aurora', 'strict', 'aurora']) {
        await p.evaluate((s) => SUITE.setStyle(s), st);
        await good(p, site, st, u + ' → ' + st);
      }
      await p.evaluate(() => SUITE.setTheme('dark'));
      await good(p, site, 'aurora', u + ' тёмная тема');
      await p.reload({ waitUntil: 'domcontentloaded' });
      await good(p, site, 'aurora', u + ' после обновления');
      is(!er.some((e) => /suite|icon/i.test(e)), u + ' ошибки', er.join('|'));
      if (er.length) console.log('к сведению', u, [...new Set(er)].join(' | ').slice(0, 200));
      await c.close();
    }),
  );
  // две вкладки: выбор кнопкой в одной меняет иконку в другой
  const a = await c.newPage(),
    d = await c.newPage();
  await a.goto(O + '/', { waitUntil: 'domcontentloaded' });
  await d.goto(O + '/meals/', { waitUntil: 'domcontentloaded' });
  await a.evaluate(() => {
    const r = document.querySelector('suite-bar').shadowRoot;
    r.querySelector('.st').click();
    r.querySelector('.pop button[data-s=sea]').click();
  });
  await d.waitForTimeout(300);
  await good(a, '', 'sea', 'выбор кнопкой');
  await good(d, 'check', 'sea', 'другая вкладка');
  await a.close();
  await d.close();
  await c.route('**/common/suite.js', (r) => r.abort());
  const e = await c.newPage();
  for (const [u, s] of Object.entries(P)) {
    if (!s) continue;
    await e.goto(O + u, { waitUntil: 'domcontentloaded' });
    const l = await links(e);
    if (s === 'sverka') {
      is(l.length === 1 && l[0].href.endsWith('/favicon.svg') && (await size(e, l[0].href)) > 0, u + ' запасная', JSON.stringify(l));
      continue;
    }
    is(l.length === 2 && l[0].href.endsWith('/favicon.ico') && l[1].href.endsWith('apple-touch-icon.png'), u + ' запасные', JSON.stringify(l));
    is((await size(e, l[1].href)) === 180, u + ' apple');
    const ico = 'data:image/x-icon;base64,' + fs.readFileSync(L.ROOT + new URL(l[0].href).pathname.slice(1)).toString('base64');
    is((await size(e, ico)) > 0, u + ' ico');
  }
  await b.close();
  t.done();
})().catch(t.done);
