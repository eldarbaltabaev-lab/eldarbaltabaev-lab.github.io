/* Состояние дня на «Главной»: отметки ставят настоящие сайты, строки появляются в карточках. Данные вымышленные. Запуск: node tests/day.e2e.js */
const L = require('./lib.js'),
  t = L.score('состояние дня');
const WED = new Date(2026, 11, 16, 9, 30),
  MON = new Date(2026, 11, 14); // «сегодня» — среда, меню с понедельника этой недели

(async () => {
  const s = await L.serve(L.NEW),
    b = await L.launch();
  const lines = (p) => p.$$eval('.card .st:not([hidden])', (a) => a.map((x) => [x.dataset.day, x.dataset.ok, x.textContent].join('|')));

  await Promise.all([
    (async () => {
      const c = await L.ctx(b),
        home = await c.newPage();
      await c.clock.setFixedTime(WED);
      await home.goto(s.url + '/');
      t('пока ничего не делали, строк нет', !(await lines(home)).length, await lines(home));

      // заявки посчитаны в соседней вкладке: «Главная» узнаёт сразу
      const p = await c.newPage();
      await p.goto(s.url + '/camp_turan/');
      await p.setInputFiles('#file-input', L.REQ);
      await p.waitForSelector('.facts');
      await home.waitForFunction(() => document.querySelector('[data-day=count]:not([hidden])'));
      const k = await p.$$eval('#summary .kpi b, #summary .kpi .num, #summary .kpi strong', (a) => a.map((x) => x.textContent.trim()));
      let q = await lines(home);
      t('строка заявок', /^count\|\w+\|Сегодня в 09:30: день \d+, ночь \d+, ланчбоксы \d+\./.test(q[0] || ''), [q, k]);
      const sum = /день (\d+), ночь (\d+), ланчбоксы (\d+)/.exec(q[0]).slice(1).map(Number);
      t('числа верны: всего 67 человек', sum[0] + sum[1] + sum[2] === 24 + 9 + 17 + 6 + 11, sum);
      const mark = await p.evaluate(() => localStorage.getItem('suite-day-count'));
      t(
        'в отметке только числа',
        Object.values(JSON.parse(mark)).every((x) => typeof x === 'number'),
        mark,
      );
      await p.reload();
      await p.waitForSelector('.facts');
      t('после обновления страницы время прежнее', JSON.parse(await p.evaluate(() => localStorage.getItem('suite-day-count'))).ts === WED.getTime());
      await p.click('#endSession');
      await p.waitForTimeout(300);
      await home.reload();
      t(
        'после «Завершить сеанс» строка остаётся',
        (await lines(home)).some((x) => /^count\|/.test(x)),
      );

      // меню скачано: сначала Word, потом картинки
      await p.goto(s.url + '/gen_menu_kerege/');
      await p.setInputFiles('#file', L.menuFrom(MON));
      await p.waitForSelector('.day-card');
      await p.evaluate(() =>
        document.querySelectorAll('#weekContainer .item input[type=checkbox]').forEach((x) => {
          if (!x.checked) x.click();
        }),
      );
      t('меню загружено, но не скачано: строки нет', !(await lines(home)).some((x) => /^menu\|/.test(x)));
      const get = async (id) => {
        const d = p.waitForEvent('download', { timeout: 30000 });
        await p.click(id);
        const m = p.locator('#dcGate:not(.hide) button').first();
        const x = await Promise.race([
          d,
          m.waitFor({ timeout: 4000 }).then(
            () => null,
            () => d,
          ),
        ]);
        if (!x) {
          await p.click('#dcGate [data-g=go]').catch(() => m.click());
          await d;
        }
      };
      await get('#weekDocx');
      await home.waitForFunction(() => /Word/.test(document.querySelector('[data-day=menu]').textContent), null, { timeout: 8000 });
      q = await lines(home);
      t('строка меню', q.includes('menu|yes|Меню по 20 декабря скачано: Word.'), q);
      await get('#weekJpeg');
      await home.waitForFunction(() => /картинки/.test(document.querySelector('[data-day=menu]').textContent), null, { timeout: 30000 });
      t('добавились картинки', (await lines(home)).includes('menu|yes|Меню по 20 декабря скачано: Word и картинки.'), await lines(home));

      // наступили другие дни
      const on = async (d) => {
        await c.clock.setFixedTime(new Date(2026, 11, d, 9));
        await home.reload();
        return lines(home);
      };
      q = await on(17);
      t(
        'назавтра: заявок ещё не было',
        q.some((x) => /^count\|no\|Сегодня заявки ещё не загружали\. Последние: 16 декабря\./.test(x)),
        q,
      );
      q = await on(19);
      t('в субботу: нет меню на следующую неделю', q.includes('menu|warn|Меню с 21 декабря ещё не скачано.'), q);
      q = await on(22);
      t('новая неделя: меню не скачано', q.includes('menu|no|На эту неделю меню ещё не скачано.'), q);
      t('ошибок JS нет', !c.er.length, c.er);
      await c.close();
    })(),
    ...[
      ['strict', 'light', 1366],
      ['sea', 'light', 390],
      ['aurora', 'dark', 1366],
      ['strict', 'dark', 360],
      ['sea', 'dark', 1024],
    ].map(async ([st, th, w]) => {
      const c = await L.ctx(b, { viewport: { width: w, height: 900 } }),
        p = await c.newPage();
      await c.clock.setFixedTime(WED);
      await p.addInitScript(
        ([st, th, ts]) => {
          localStorage.setItem('suite-style', st);
          localStorage.setItem('theme', th);
          localStorage.setItem('suite-day-count', JSON.stringify({ ts, files: 9, errors: 1, day: 1250, night: 340, lbx: 27, missing: 2, repeats: 3 }));
          localStorage.setItem('suite-day-sverka', JSON.stringify({ ts, days: 31, lost: 2, n: 13 }));
          localStorage.setItem('suite-day-menu', JSON.stringify([{ from: '14.12.2026', to: '20.12.2026', week: 2, ts, whole: ['Word', 'JPEG'] }]));
        },
        [st, th, WED.getTime()],
      );
      await p.goto(s.url + '/');
      await p.waitForTimeout(300);
      const n = `${st} ${th} ${w}: `;
      t(n + 'три строки на месте', (await lines(p)).length === 3, await lines(p));
      t(n + 'без прокрутки вбок', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      // карточки одного ряда (верх совпадает): кнопки, заголовки и ссылки стоят на одной высоте
      const go = await p.$$eval('.card', (a) => a.map((x) => ['', '.go', 'ul', 'h2'].map((q) => Math.round((q ? x.querySelector(q) : x).getBoundingClientRect().top)).join()));
      t(n + 'ряды карточек ровные', new Set(go).size === new Set(go.map((x) => x.split(',')[0])).size && (w < 1181 || new Set(go).size === 1), go);
      if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}/day_${st}_${w}.png` });
      await c.close();
    }),
    (async () => {
      // в памяти браузера мусор
      const c = await L.ctx(b),
        p = await c.newPage();
      await p.addInitScript(() => {
        localStorage.setItem('suite-day-count', '{сломано');
        localStorage.setItem('suite-day-menu', '5');
      });
      await p.goto(s.url + '/');
      t('испорченная отметка ничего не ломает', !(await lines(p)).length && !c.er.length, c.er);
      await c.close();
    })(),
  ]);
  await b.close();
  t.done();
})().catch(t.done);
