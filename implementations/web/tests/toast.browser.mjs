import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium, expect } from '@playwright/test';

const out = resolve('out');
const evidence = resolve('../../output/qa/toast-2026-12-08');
const contentTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = resolve(out, '.' + (path === '/' ? '/index.html' : path));
  if (!file.startsWith(out + sep)) { res.writeHead(403).end(); return; }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream' }).end(data);
  } catch { res.writeHead(404).end(); }
});

let browser;
try {
  await mkdir(evidence, { recursive: true });
  await new Promise((done, fail) => server.listen(0, '127.0.0.1', done).once('error', fail));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1100, height: 850 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  await page.goto(origin);
  await page.evaluate(() => document.fonts.ready);
  const section = page.getByRole('heading', { name: 'Toast', exact: true }).locator('..');
  const notices = section.locator('[data-blueheart="toast"]');
  const close = notice => notice.getByRole('button', { name: 'Cerrar notificación' });
  const open = type => section.getByRole('button', { name: `Mostrar ${type}`, exact: true });
  const status = section.locator('[data-toast-status]');
  const alert = section.locator('[data-toast-alert]');
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 100));

  const measured = [];
  const types = ['neutral', 'info', 'success', 'warning', 'error', 'loading'];
  for (const theme of ['Contable', 'Administrativo', 'Servicios', 'Personas']) {
    await page.getByRole('combobox', { name: 'Tema', exact: true }).selectOption(theme);
    for (const type of types) {
      await open(type).click();
      await expect(notices).toHaveCount(1);
      await expect(notices).toHaveAttribute('data-type', type);
      await expect(open(type)).toBeFocused();
      const isAlert = ['warning', 'error'].includes(type);
      await expect(isAlert ? alert : status).not.toHaveText('');
      await expect(isAlert ? alert : status).toHaveAttribute('role', isAlert ? 'alert' : 'status');
      await expect(close(notices)).toHaveAttribute('data-surface', 'default');
      assert.deepEqual(await close(notices).evaluate(el => [el.offsetWidth, el.offsetHeight]), [32, 32]);
      const box = await notices.evaluate(el => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const accent = el.querySelector('.bh-toast-accent');
        const title = el.querySelector('.bh-toast-title');
        const description = el.querySelector('.bh-toast-description');
        const indicator = el.querySelector('.bh-toast-indicator, .bh-toast-loader');
        const accentSize = accent.getBoundingClientRect();
        return {
          top: rect.top, right: innerWidth - rect.right, width: rect.width, height: rect.height,
          border: style.borderTopWidth, radius: style.borderTopLeftRadius, shadow: style.boxShadow,
          padding: getComputedStyle(el.querySelector('.bh-toast-content')).padding,
          contentGap: getComputedStyle(el.querySelector('.bh-toast-content')).gap,
          textGap: getComputedStyle(el.querySelector('.bh-toast-text')).gap,
          bodyGap: getComputedStyle(el.querySelector('.bh-toast-body')).gap,
          accentWidth: accentSize.width, accentHeight: accentSize.height,
          background: getComputedStyle(accent).backgroundColor,
          accentToken: style.getPropertyValue(`--toast-color-accent-${el.dataset.type}`).trim(),
          icon: indicator.getBoundingClientRect().width,
          font: [getComputedStyle(title).fontWeight, getComputedStyle(description).fontWeight,
            getComputedStyle(title).fontSize, getComputedStyle(description).lineHeight,
            getComputedStyle(description).webkitLineClamp, getComputedStyle(title).fontFamily],
        };
      });
      assert.deepEqual([box.top, box.right, box.width, box.accentWidth, box.icon], [24, 24, 374, 4, 24]);
      assert.equal(box.accentHeight, box.height - 2);
      assert.deepEqual([box.border, box.radius, box.padding, box.contentGap, box.textGap, box.bodyGap],
        ['1px', '8px', '16px', '12px', '4px', '8px']);
      assert.ok(box.shadow.includes('0px 8px 24px -2px'));
      assert.deepEqual(box.font.slice(0, 5), ['600', '400', '14px', '20px', '3']);
      assert.match(box.font[5], /Manrope/);
      assert.ok(box.accentToken);
      measured.push({ theme, type, ...box });
      const action = notices.getByRole('button', { name: 'Ver detalle' });
      await expect(action).toHaveCount(type === 'error' ? 1 : 0);
      if (type === 'error') {
        await expect(action).toHaveAttribute('data-variant', 'secondary');
        await expect(action).toHaveAttribute('data-size', 'small');
        await action.click();
        await expect(section.getByText('Detalle del lote de ejemplo abierto.')).toBeVisible();
      }
      await close(notices).click();
      await expect(notices).toHaveCount(0);
    }
  }
  assert.ok(new Set(measured.filter(x => x.type === 'loading').map(x => x.background)).size > 1);

  for (const type of ['warning', 'error', 'loading', 'warning']) await open(type).click();
  await expect(notices).toHaveCount(3);
  assert.deepEqual(await notices.evaluateAll(items => items.map(x => x.dataset.type)), ['warning', 'loading', 'error']);
  const [first, second] = await Promise.all([notices.nth(0).boundingBox(), notices.nth(1).boundingBox()]);
  assert.equal(second.y - (first.y + first.height), 8);
  await page.clock.runFor(10_000);
  await expect(notices).toHaveCount(3);
  await page.screenshot({ path: resolve(evidence, 'stack-web.png') });
  while (await notices.count()) await close(notices.first()).click();

  await open('loading').click();
  await page.clock.runFor(10_000);
  await expect(notices).toHaveAttribute('data-type', 'loading');
  await section.getByRole('button', { name: 'Completar proceso' }).click();
  await expect(notices).toHaveAttribute('data-type', 'success');
  await expect(status).toContainText('Timbrado completo');
  await page.mouse.move(8, 8);
  await page.clock.runFor(5_999);
  await expect(notices).toHaveCount(1);
  await page.clock.runFor(1);
  await expect(notices).toHaveCount(0);

  await open('info').click();
  await page.clock.runFor(3_000);
  await notices.hover();
  await page.clock.runFor(7_000);
  await expect(notices).toHaveCount(1);
  await close(notices).focus();
  await page.mouse.move(8, 8);
  await page.clock.runFor(7_000);
  await expect(notices).toHaveCount(1);
  await open('info').focus();
  await page.clock.runFor(2_999);
  await expect(notices).toHaveCount(1);
  await page.clock.runFor(1);
  await expect(notices).toHaveCount(0);

  await page.setViewportSize({ width: 320, height: 650 });
  await open('warning').click();
  const narrow = await notices.boundingBox();
  assert.ok(narrow.x >= 0 && narrow.x + narrow.width <= 320 && narrow.width < 374);
  await close(notices).focus();
  await page.keyboard.press('Enter');
  await expect(notices).toHaveCount(0);
  await expect(open('warning')).toBeFocused();
  assert.deepEqual(errors, []);

  const report = { status: 'PASS', browser: browser.version(), measured, narrow,
    checks: ['six variants × four themes', 'tokenized geometry and typography', 'optional action and dismiss',
      'polite and assertive announcements', 'newest-first maximum three with 8px separation', 'persistent variants',
      'loading replacement and 6s expiration', 'independent pointer and focus pause', 'narrow viewport and focus recovery'] };
  await writeFile(resolve(evidence, 'browser.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ status: report.status, browser: report.browser, checks: report.checks, cases: measured.length }));
} finally {
  await browser?.close();
  server.close();
}
