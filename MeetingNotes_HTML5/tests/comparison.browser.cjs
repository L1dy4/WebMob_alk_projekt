const assert = require('node:assert/strict');
const {after, before, test} = require('node:test');
const {spawn} = require('node:child_process');
const {setTimeout: delay} = require('node:timers/promises');
const {chromium} = require('playwright');

const origin = 'http://127.0.0.1:5500';
const markup = '<b>HTML-ként nem jelenik meg</b>';
let server;
let browser;

before(async () => {
  server = spawn('python3', ['-m', 'http.server', '5500', '--bind', '127.0.0.1'], {stdio: 'ignore'});
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await fetch(origin).then(response => response.ok, () => false)) break;
    await delay(100);
  }
  browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
});

after(async () => {
  await browser?.close();
  server?.kill();
});

async function comparisonPage(work, {pending = false, httpError = false, race = false} = {}) {
  const page = await browser.newPage();
  let authenticated = true;
  try {
    await page.route('**/js/config.js', route => route.fulfill({
      contentType: 'application/javascript',
      body: 'window.MeetingNotesConfig = {apiBaseUrl: location.origin};'
    }));
    await page.route('**/api/**', async route => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/api/auth/logout') authenticated = false;
      const reply = async (json, status = 200) => route.fulfill({json, status});
      if (path === '/api/auth/me') return reply({client: 'W04 teszt', email: 'test@example.invalid'}, authenticated ? 200 : 401);
      if (path === '/api/auth/csrf') return reply({csrfToken: 'browser-test'});
      if (path === '/api/meetings') return reply([
        {id: 'first', title: 'Első próba', time: '2026-04-04T10:00:00Z'},
        {id: 'second', title: 'Második próba', time: '2026-04-04T11:00:00Z'}
      ]);
      if (/^\/api\/meetings\/(first|second)$/.test(path)) {
        return reply({status: pending && path.endsWith('second') ? 'running' : 'completed', started_at: '2026-04-06T10:00'});
      }
      if (path.endsWith('/transcript') && race) await delay(650);
      if (path.endsWith('/transcript') && path.includes('/second/') && (pending || httpError)) {
        return reply({}, pending ? 404 : 503);
      }
      if (path.endsWith('/transcript') || path.endsWith('/summary')) {
        const body = path.endsWith('/summary') ? 'Azonos összefoglaló' : (path.includes('/first/') ? 'Régi' : 'Új') + ' ' + markup;
        return route.fulfill({contentType: 'text/plain', body}).catch(() => {});
      }
      return reply({});
    });
    await page.goto(origin);
    await page.locator('#loginBackdrop').waitFor({state: 'hidden'});
    await page.locator('[data-nav="compare"]').click();
    await page.locator('#compareFirst').selectOption('first');
    await page.locator('#compareSecond').selectOption('second');
    await work(page);
  } finally {
    await page.close();
  }
}

test('külön megbeszélések, eltérés, inert HTML, majd azonos összefoglalók és kijelentkezés', async () => {
  await comparisonPage(async page => {
    await page.locator('#compareFirstText del').waitFor();
    assert.equal(await page.locator('#compareFirstTitle').textContent(), 'Első próba');
    assert.match(await page.locator('#compareSecondDate').textContent(), /2026\.04\.06/);
    assert.equal(await page.locator('#compareSecond option[value="first"]').evaluate(option => option.disabled), true);
    assert.match(await page.locator('#compareSecondText ins').textContent(), /Új/);
    assert.ok((await page.locator('#compareFirstText').textContent()).includes(markup));
    assert.equal(await page.locator('#compareFirstText b').count(), 0);
    await page.locator('#compareType').selectOption('summary');
    await page.getByText('A két szöveg azonos.').waitFor();
    assert.equal(await page.locator('#compareResults ins, #compareResults del').count(), 0);
    await page.locator('#logoutBtn').click();
    await page.locator('#loginBackdrop').waitFor();
    assert.equal(await page.locator('#compareFirstText').textContent(), '');
  });
});

test('feldolgozás alatt álló eredmény mellett a meglévő szöveg olvasható', async () => {
  await comparisonPage(async page => {
    await page.getByText('Az eredmény feldolgozás alatt áll.').waitFor();
    assert.match(await page.locator('#compareFirstText').textContent(), /Régi/);
  }, {pending: true});
});

test('API-hibánál érthető visszajelzést kap a felhasználó', async () => {
  await comparisonPage(async page => {
    await page.getByText('Az eredmények nem tölthetők be. Próbáld újra a kiválasztást.').waitFor();
    assert.equal(await page.locator('#compareResults').isHidden(), true);
  }, {httpError: true});
});

test('egy lassú korábbi lekérés nem írja felül az új nézetet', async () => {
  await comparisonPage(async page => {
    await page.locator('#compareType').selectOption('summary');
    await page.getByText('A két szöveg azonos.').waitFor();
    await delay(720);
    assert.equal(await page.locator('#compareFirstText').textContent(), 'Azonos összefoglaló');
  }, {race: true});
});

test('valódi szerverről érkező átiratok és összefoglalók összevetése', {
  skip: !process.env.MEETINGNOTES_LIVE_USER
}, async () => {
  const page = await browser.newPage();
  try {
    await page.goto(origin);
    await page.locator('#loginEmail').fill(process.env.MEETINGNOTES_LIVE_USER);
    await page.locator('#loginPassword').fill(process.env.MEETINGNOTES_LIVE_PASSWORD);
    await page.locator('#loginButton').click();
    await page.locator('#loginBackdrop').waitFor({state: 'hidden'});
    await page.locator('[data-nav="compare"]').click();
    await page.locator('#compareFirst').selectOption({label: 'Első próba'});
    await page.locator('#compareSecond').selectOption({label: 'Második próba'});
    await page.locator('#compareFirstText del').waitFor();
    assert.match(await page.locator('#compareFirstText').textContent(), /Régi döntés/);
    assert.match(await page.locator('#compareSecondText').textContent(), /Új döntés/);
    assert.equal(await page.locator('#compareFirstText b').count(), 0);
    assert.equal(await page.locator('#compareFirst option').count(), 3);
    await page.locator('#compareType').selectOption('summary');
    await page.getByText('A két szöveg azonos.').waitFor();
  } finally {
    await page.close();
  }
});
