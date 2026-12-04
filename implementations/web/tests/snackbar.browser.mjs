import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium, expect } from '@playwright/test';

const out = resolve('out');
const evidence = resolve('../../output/qa/snackbar-2026-12-04');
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
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(origin);
  await page.evaluate(() => document.fonts.ready);
  const section = page.getByRole('heading', { name: 'Snackbar', exact: true }).locator('..');
  const toast = section.locator('[data-blueheart="snackbar"]');
  const status = section.locator('[data-snackbar-status]');
  const inline = section.getByRole('button', { name: 'Mostrar inline' });
  const stacked = section.getByRole('button', { name: 'Mostrar stacked' });
  const close = toast.getByRole('button', { name: 'Cerrar notificación' });
  const undo = toast.getByRole('button', { name: 'Deshacer' });
  await expect(status).toHaveText('');
  await inline.click();
  await expect(status).toHaveAttribute('role', 'status');
  await expect(status).toHaveAttribute('aria-live', 'polite');
  await expect(status).toHaveText('Póliza P-0042 guardada como borrador.');
  await expect(inline).toBeFocused();
  await expect(toast.locator('.bh-snackbar-icon')).toHaveCount(0);
  await expect(toast.getByRole('button')).toHaveCount(1);
  await expect(close).toHaveAttribute('data-surface', 'inverse');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await expect(close).toHaveAttribute('data-state', 'focus');
  await page.keyboard.press('Escape');
  await expect(toast).toHaveCount(0);
  await expect(stacked).toBeFocused();
  await expect(status).toHaveText('');

  const measures = [];
  for (const theme of ['Contable', 'Administrativo', 'Servicios', 'Personas']) {
    await page.getByRole('combobox', { name: 'Tema', exact: true }).selectOption(theme);
    for (const [width, layout] of [[1100, 'inline'], [360, 'stacked']]) {
      await page.setViewportSize({ width, height: 850 });
      await (layout === 'inline' ? inline : stacked).click();
      await expect(toast).toHaveAttribute('data-layout', layout);
      await expect(toast).toHaveCount(1);
      if (layout === 'stacked') {
        await expect(undo).toHaveAttribute('data-surface', 'inverse');
        await expect(undo).toHaveAttribute('data-size', 'small');
        await expect(toast.locator('.bh-snackbar-icon')).toHaveAttribute('aria-hidden', 'true');
      }
      const measure = await toast.evaluate(el => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const message = el.querySelector('.bh-snackbar-message');
        const messageStyle = getComputedStyle(message);
        const icon = el.querySelector('.bh-snackbar-icon');
        return {
          width: rect.width, bottom: innerHeight - rect.bottom, center: rect.left + rect.width / 2,
          background: style.backgroundColor, text: style.color, gap: style.gap,
          padding: style.padding, radius: style.borderRadius, shadow: style.boxShadow, direction: style.flexDirection,
          message: [messageStyle.fontFamily, messageStyle.fontWeight, messageStyle.fontSize, messageStyle.lineHeight,
            message.getBoundingClientRect().height],
          icon: icon ? [icon.getBoundingClientRect().width, icon.getBoundingClientRect().height, getComputedStyle(icon).color] : null,
        };
      });
      assert.equal(measure.bottom, 24);
      assert.ok(Math.abs(measure.center - width / 2) <= .5);
      assert.ok(measure.width >= Math.min(320, width - 48) && measure.width <= Math.min(616, width - 48));
      assert.equal(measure.background, 'rgb(30, 41, 59)');
      assert.equal(measure.text, 'rgb(255, 255, 255)');
      assert.ok(measure.shadow.includes('0px 8px 24px -2px'));
      assert.equal(measure.radius, '8px');
      assert.equal(measure.direction, layout === 'inline' ? 'row' : 'column');
      assert.equal(measure.padding, layout === 'inline' ? '8px 8px 8px 16px' : '12px 8px 8px 16px');
      assert.equal(measure.gap, layout === 'inline' ? '12px' : '4px');
      assert.match(measure.message[0], /Manrope/);
      assert.deepEqual(measure.message.slice(1, 4), ['400', '14px', '20px']);
      assert.ok(measure.message[4] <= 40);
      if (layout === 'stacked') assert.deepEqual(measure.icon, [20, 20, 'rgb(255, 255, 255)']);
      measures.push({ theme, width, layout, ...measure });
      if (theme === 'Contable') await toast.screenshot({ path: resolve(evidence, `${layout}-web.png`) });
      await close.click();
      await expect(toast).toHaveCount(0);
    }
  }

  await page.setViewportSize({ width: 1100, height: 850 });
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 100));
  await inline.click();
  await page.mouse.move(8, 8);
  await page.clock.runFor(5999);
  await expect(toast).toHaveCount(1);
  await page.clock.runFor(1);
  await expect(toast).toHaveCount(0);

  await stacked.click();
  await page.mouse.move(8, 8);
  await page.clock.runFor(5000);
  await undo.hover();
  await page.clock.runFor(12000);
  await expect(toast).toHaveCount(1);
  await undo.focus();
  await page.mouse.move(8, 8);
  await page.clock.runFor(12000);
  await expect(toast).toHaveCount(1);
  await inline.focus();
  await page.clock.runFor(4999);
  await expect(toast).toHaveCount(1);
  await page.clock.runFor(1);
  await expect(toast).toHaveCount(0);

  await inline.click();
  await page.clock.runFor(5500);
  await stacked.click();
  await page.clock.runFor(500);
  await expect(toast).toHaveCount(1);
  await expect(toast).toHaveAttribute('data-layout', 'stacked');
  await undo.click();
  await expect(status).toHaveText('Se deshizo el último cambio.');
  await expect(toast).toHaveCount(1);
  await expect(toast).toHaveAttribute('data-layout', 'inline');
  assert.deepEqual(errors, []);

  const output = { status: 'PASS', browser: browser.version(), measurements: measures,
    checks: ['polite live region', 'focus and Escape', '6 s timeout', '10 s with action and pause/resume',
      'replacement resets timer', 'optional action callback', 'close and two layouts in four themes'],
    pageErrors: errors };
  await writeFile(resolve(evidence, 'web.json'), JSON.stringify(output, null, 2) + '\n');
  console.log(`PASS · Chrome ${output.browser}; ${measures.length} geometrías; temporizador, foco y reemplazo.`);
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
