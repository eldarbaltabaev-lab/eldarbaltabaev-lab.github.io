/* Все сайты вместе: переходы, память стиля, вход и файлы на «Проверке отчётов», запасной вид без общего файла. node tests/suite.e2e.js */
const L = require('./lib.js');
const t = L.score('общий стиль и переходы');
(async () => {
  const s = await L.serve(L.NEW),
    b = await L.launch(),
    U = s.url;
  const st = (p) => p.evaluate(() => [document.documentElement.dataset.s, document.documentElement.dataset.theme]);
  await Promise.all([
    (async () => {
      // 1. переходы и стиль
      const c = await L.ctx(b),
        p = await c.newPage();
      await p.addInitScript(
        ([d]) => {
          if (!localStorage.getItem('demo-db')) localStorage.setItem('demo-db', d);
        },
        [L.refDb],
      );
      await p.goto(U + '/');
      t('первый вход: Строгий, светлая', String(await st(p)) === 'strict,light', await st(p));
      const bar = (q) => p.locator('suite-bar').locator(q);
      await bar('.st').click();
      t('окно стилей открылось', await bar('.pop').isVisible());
      await p.keyboard.press('Escape');
      t('Esc закрывает', !(await bar('.pop').isVisible()));
      await bar('.st').click();
      await bar('.pop [data-s=sea]').click();
      await bar('.th').click();
      t('Море, тёмная', String(await st(p)) === 'sea,dark', await st(p));
      for (const [n, path, title, h1 = title] of [
        ['Генерация Меню', '/gen_menu_kerege/', 'Генерация Меню'],
        ['Подсчёт заявок на питание', '/camp_turan/', 'Подсчёт заявок на питание'],
        ['Проверка отчётов по питанию', '/meals/', 'Проверка отчётов по питанию'],
        ['Сверка Report', '/sverka_report/', 'Сверка Report: кто пропал из выгрузки', 'Кто пропал из выгрузки'],
        ['Главная', '/', 'Главная'],
      ]) {
        await bar(`nav a[title="${n}"]`).click();
        await p.waitForURL(U + path);
        await p.waitForTimeout(400);
        t('стиль сохранился: ' + n, String(await st(p)) === 'sea,dark', await st(p));
        t('название: ' + n, (await p.title()) === title && (await p.textContent('h1')).trim() === h1, [await p.title(), await p.textContent('h1')]);
        t('отмечена вкладка ' + n, (await bar('nav a[aria-current]').getAttribute('title')) === n);
      }
      t('вкладка браузера одна', c.pages().length === 1);
      // карточки
      const links = await p.$$eval('main a', (a) => a.map((x) => x.getAttribute('href')));
      for (const h of [...new Set(links)]) {
        const r = await p.request.get(U + h.split('#')[0]);
        t('ссылка работает ' + h, r.ok());
      }
      await p.click('text=Словарь переводов');
      await p.waitForTimeout(700);
      t('словарь открылся сразу', (await p.isVisible('#dictModal')) && !(await p.evaluate(() => location.hash)));
      // клавиша T на сайте заявок меняет тему для всех; «Назад» показывает новый выбор
      await p.goto(U + '/camp_turan/page4.html');
      await p.keyboard.press('t');
      await p.waitForTimeout(200);
      t('клавиша T: светлая', String(await st(p)) === 'sea,light', await st(p));
      await p.keyboard.press('t');
      await p.keyboard.press('t');
      await p.waitForTimeout(200);
      t('T ещё дважды: снова светлая', String(await st(p)) === 'sea,light', await st(p));
      const q = await c.newPage();
      await q.goto(U + '/meals/');
      await p.goto(U + '/camp_turan/page2.html');
      await p.click('.style-opt[data-style=aurora]');
      await p.waitForTimeout(300);
      t('в Настройках отмечена Аврора', (await p.getAttribute('.style-opt[data-style=aurora]', 'aria-checked')) === 'true');
      t('соседняя вкладка сменила стиль сама', String(await st(q)) === 'aurora,light', await st(q));
      await q.close();
      await p.goto(U + '/');
      await p.goto(U + '/gen_menu_kerege/');
      await bar('.st').click();
      await bar('.pop [data-s=strict]').click();
      await p.goBack();
      await p.waitForTimeout(400);
      t('кнопка «Назад»: стиль новый', (await st(p))[0] === 'strict', await st(p));
      t('ошибок JS нет (переходы)', !c.er.length, c.er);
      await c.close();
    })(),
    (async () => {
      // 2. проверка: вход, файлы, сервер
      const c = await L.ctx(b),
        p = await c.newPage();
      await p.addInitScript(
        ([d]) => {
          if (!localStorage.getItem('demo-db')) localStorage.setItem('demo-db', d);
        },
        [L.refDb],
      );
      const login = async (m) => {
          await p.fill('#le', m);
          await p.fill('#lp', 'x');
          await p.click('#lb');
          await p.waitForFunction(() => document.querySelector('#lg').classList.contains('hid'));
          await p.waitForTimeout(500);
        },
        files = () => p.$$eval('#res .fn', (a) => a.map((x) => x.textContent)),
        back = async () => {
          await p.locator('suite-bar').locator('nav a').nth(1).click();
          await p.waitForURL(U + '/gen_menu_kerege/');
          await p.locator('suite-bar').locator('nav a').nth(3).click();
          await p.waitForURL(U + '/meals/');
          await p.waitForFunction(() => document.querySelector('#lg').classList.contains('hid'));
          await p.waitForTimeout(700);
        };
      await p.goto(U + '/meals/#svodnaya');
      await p.waitForTimeout(500);
      t('до входа видна форма', await p.isVisible('#lgf'));
      t(
        'с формы входа можно уйти на Главную',
        (await p.locator('suite-bar').locator('nav a').first().isVisible()) &&
          (await p.evaluate(() => {
            const r = document.querySelector('suite-bar').getBoundingClientRect();
            return document.elementFromPoint(100, r.height / 2).tagName === 'SUITE-BAR';
          })),
      );
      await login(L.mail.perm);
      t('после входа сразу Сводная', await p.isVisible('#p-s0'));
      t('чужие городки скрыты', !(await p.isVisible('[data-t="s1"]')));
      await p.click('[data-t="c"]');
      await p.setInputFiles('#fi', L.DAY(5, true));
      await p.waitForSelector('.tiles');
      await p.waitForTimeout(500);
      await back();
      t('файлы вернулись после перехода', (await files()).length === 2, await files());
      t('об этом сказано', /восстановлены/.test(await p.innerText('#msg')), await p.innerText('#msg'));
      t('замечания на месте', /1/.test(await p.innerText('.tile.er')));
      await p.setInputFiles('#fi', L.DAY(5));
      await p.waitForTimeout(900);
      await p.click('[data-a="sv"]');
      await p.waitForTimeout(400);
      const db = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('demo-db'))));
      t(
        'день записан на сервер',
        db.some((k) => k === `users/u-${L.mail.perm}/days/2026-12-05`),
        db,
      );
      await back();
      await p.click('[data-t="s0"]');
      t('сводная читается с сервера', /TOTAL[^\n]*24/.test((await p.innerText('#p-s0')).replace(/\t/g, ' ')));
      await p.click('[data-t="c"]');
      await p.click('[data-a="cf"]');
      await p.waitForTimeout(300);
      await back();
      t('очищенные файлы не возвращаются', !(await files()).length);
      await p.setInputFiles('#fi', L.DAY(4));
      await p.waitForTimeout(700);
      const q = await c.newPage();
      await q.goto(U + '/meals/');
      await q.waitForTimeout(900);
      t('в новой вкладке браузера старых файлов нет', !(await q.$$('#res .fn')).length);
      await q.close();
      await p.click('#lo');
      await p.waitForTimeout(500);
      t('после выхода файлов на экране нет', !(await files()).length);
      await login(L.mail.perm);
      t('тот же аккаунт после «Выйти»: файлы стёрты', !(await files()).length);
      await p.click('#lo');
      await p.waitForTimeout(300);
      await login(L.mail.kerege);
      t('другой аккаунт чужих файлов не видит', !(await files()).length);
      t('у другого аккаунта свой городок', /Kerege/.test(await p.innerText('#hcamp')));
      const leak = await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('demo-db'))).includes('Record_0'));
      t('имена файлов на сервер не ушли', !leak);
      t('ошибок JS нет (проверка)', !c.er.length, c.er);
      await c.close();
    })(),
    (async () => {
      // 3. общий файл не загрузился: сайты в прежнем виде
      const c = await L.ctx(b),
        p = await c.newPage();
      await c.route('**/common/suite.js', (r) => r.abort());
      await p.goto(U + '/gen_menu_kerege/');
      await p.waitForTimeout(300);
      t('запас: меню работает', await p.isVisible('#themeToggle'));
      await p.setInputFiles('#file', L.MENU);
      await p.waitForSelector('.day-card');
      await p.goto(U + '/camp_turan/');
      await p.waitForTimeout(300);
      t('запас: заявки, кнопка темы на месте', await p.isVisible('#themeToggle'));
      await p.click('#themeToggle');
      await p.goto(U + '/camp_turan/page2.html');
      t('запас: настройки открываются', (await p.isVisible('text=Границы таблицы')) && !(await p.isVisible('#stylePick')));
      await p.goto(U + '/meals/');
      await p.waitForTimeout(300);
      t('запас: проверка, форма входа', await p.isVisible('#lgf'));
      await p.goto(U + '/');
      t('запас: главная с карточками', (await p.$$('.card')).length === 4);
      await p.goto(U + '/sverka_report/');
      t('запас: сверка в своём виде, кнопка темы на месте', (await p.isVisible('#theme')) && (await p.evaluate(() => getComputedStyle(document.querySelector('.hero')).backgroundColor)) === 'rgb(10, 44, 35)');
      t('ошибок JS нет (запас)', !c.er.length, c.er);
      await c.close();
    })(),
    (async () => {
      // 4. «Сверка Report» под общей шапкой: стили, отклик на «Главной», ничего не уходит наружу
      const c = await L.ctx(b, { reducedMotion: 'no-preference' }),
        p = await c.newPage(),
        F = require(L.ROOT + 'sverka_report/tests/fake.js'),
        M = F.month(5, { 2: ['Aidar Testov'], 4: ['Aidar Testov', 'Petr Obrazcov'] }),
        out = [];
      p.on('request', (r) => !r.url().startsWith(U) && !/^(data|blob):/.test(r.url()) && out.push(r.url()));
      const idle = () => p.waitForFunction(() => !document.querySelector('[data-pick]').disabled),
        look = () =>
          p.evaluate(() => {
            const v = (q, k) => getComputedStyle(document.querySelector(q))[k];
            return { bg: v('body', 'backgroundColor') + v('body', 'backgroundImage').slice(0, 60), btn: v('.b.main', 'backgroundImage') + v('.b.main', 'backgroundColor'), font: v('body', 'fontFamily'), ray: getComputedStyle(document.querySelector('.hero')).getPropertyValue('--sc-line').trim() };
          });
      await p.goto(U + '/sverka_report/#lyudi');
      t('сверка: своя кнопка темы скрыта, горизонт картинки задан', !(await p.isVisible('#theme')) && /px/.test(await p.evaluate(() => document.documentElement.style.getPropertyValue('--scene-y'))));
      const seen = [];
      for (const [s, ray] of [['strict', 'ruler'], ['sea', 'wave'], ['aurora', 'aurora']]) {
        for (const th of ['light', 'dark']) {
          await p.evaluate(([s, th]) => (SUITE.setStyle(s), SUITE.setTheme(th)), [s, th]);
          const l = await look();
          t(`сверка: луч «${ray}»`, l.ray === ray, l.ray);
          seen.push(l.bg + l.btn);
        }
      }
      t('сверка: шесть разных видов', new Set(seen).size === 6, seen);
      await p.setInputFiles('#f-own', M.ours);
      await idle();
      await p.setInputFiles('#f-site', [M.site]);
      await idle();
      t('сверка: по ссылке с «Главной» открылось «По людям»', (await p.getAttribute('[data-v=people]', 'aria-pressed')) === 'true');
      const mem = await p.evaluate(() => JSON.stringify({ ...localStorage }));
      t('сверка: в памяти браузера нет ни имён, ни файлов', !/Testov|Obrazcov|xlsx|PRIMER/i.test(mem), mem);
      t('сверка: отметка только из чисел', Object.values(JSON.parse(JSON.parse(mem)['suite-day-sverka'])).every((x) => typeof x === 'number'), mem);
      // луч дошёл до низа и отдыхает до 2,2 с, поэтому смотрим 2,8 с
      const moved = () =>
        p.evaluate(async () => {
          const c = document.querySelector('#scan'),
            a = c.toDataURL();
          for (let i = 0; i < 14; i++) {
            await new Promise((r) => setTimeout(r, 200));
            if (c.toDataURL() !== a) return true;
          }
          return false;
        });
      t('сверка: сканер движется', await moved());
      await p.evaluate(() => SUITE.setFx(false));
      await p.waitForTimeout(200);
      t('сверка: «Эффекты» выключены, сканер стоит', !(await moved()));
      await p.evaluate(() => SUITE.setFx(true));
      const [d] = await Promise.all([p.waitForEvent('download'), p.click('#dl')]);
      t('сверка: Excel скачан', /Пропали из выгрузки/.test(d.suggestedFilename()), d.suggestedFilename());
      await p.goto(U + '/');
      const line = await p.innerText('[data-day=sverka]');
      t('строка в карточке на «Главной»', /^Сегодня в .*: сверено 5 дней, пропали 2 человека\.$/.test(line), line);
      t('сверка и «Главная»: ни одного запроса наружу', !out.length, out);
      for (const w of [360, 760, 1000, 1180, 1261, 1920]) {
        await p.setViewportSize({ width: w, height: 800 });
        for (const u of ['/', '/sverka_report/']) {
          await p.goto(U + u);
          const o = await p.evaluate(() => {
            const r = document.querySelector('suite-bar').shadowRoot,
              n = r.querySelectorAll('nav a')[4].getBoundingClientRect(),
              k = r.querySelector('.ctl').getBoundingClientRect();
            return [document.documentElement.scrollWidth - innerWidth, n.right <= innerWidth && (n.right <= k.left || n.top >= k.bottom)];
          });
          t(`ширина ${w} ${u}: ничего не вылезает`, o[0] <= 0 && o[1], o);
        }
      }
      t('ошибок JS нет (сверка)', !c.er.length, c.er);
      await c.close();
    })(),
  ]);
  await b.close();
  t.done();
})().catch(t.done);
