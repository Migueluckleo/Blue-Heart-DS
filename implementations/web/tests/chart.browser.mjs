import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const evidence = resolve('../../output/qa/charts-2026-11-26');
const html = resolve(process.argv[2] ?? join(evidence, 'charts-demo.html'));
const tmp = await mkdtemp(join(tmpdir(), 'blueheart-charts-'));
const moved = join(tmp, 'Charts BlueHeart prueba local.html');
const errors = [];
const requests = [];
let browser;
try {
  await copyFile(html, moved);
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1240, height: 940 } });
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
  await page.route(/^https?:/, route => route.abort());
  await page.goto(pathToFileURL(moved).href);
  await page.evaluate(() => document.fonts.ready);
  const charts = page.locator('[data-blueheart=chart]');
  await page.waitForFunction(() => document.querySelectorAll('.recharts-surface').length === 7);
  assert.equal(await charts.count(), 8);
  const types = await charts.evaluateAll(nodes => nodes.map(node => node.dataset.type));
  assert.deepEqual(types, ['bar', 'bar-stacked', 'composed', 'line', 'area', 'donut', 'bar-horizontal', 'empty']);
  const graph = type => page.locator(`[data-blueheart=chart][data-type=${type}]`);
  const markCounts = {};
  for (const [type, selector, count] of [
    ['bar', '.recharts-bar-rectangle path', 12],
    ['bar-stacked', '.recharts-bar-rectangle path', 18],
    ['composed', '.recharts-line-curve', 1],
    ['line', '.recharts-line-curve', 2],
    ['area', '.recharts-area-area', 1],
    ['donut', '.recharts-pie-sector path', 5],
    ['bar-horizontal', '.recharts-bar-rectangle path', 5],
  ]) {
    const mark = graph(type).locator(selector);
    await mark.first().waitFor({ state: 'attached' });
    markCounts[type] = await mark.count();
    assert.equal(markCounts[type], count);
  }
  assert.match(await graph('empty').innerText(), /Sin movimientos en este periodo/);
  assert.equal(await graph('empty').locator('svg').count(), 0);
  assert.match(await graph('donut').locator('.bh-chart-total strong').innerText(), /520,000/);

  const group = graph('bar');
  const firstMark = group.locator('.recharts-bar-rectangle path').first();
  const themeChecks = [];
  for (const theme of ['Contable', 'Administrativo', 'Servicios', 'Personas']) {
    await page.getByRole('combobox', { name: 'Tema' }).selectOption({ label: theme });
    const mark = await firstMark.evaluate(node => getComputedStyle(node).fill);
    const legend = await group.locator('.bh-chart-marker').first().evaluate(node => getComputedStyle(node).backgroundColor);
    assert.equal(mark, legend);
    assert.match(mark, /13(?:\.\d+)?, 124(?:\.\d+)?, 95(?:\.\d+)?/);
    themeChecks.push({ theme, mark, legend });
  }

  await firstMark.hover();
  await group.locator('.bh-chart-tooltip').waitFor();
  assert.match(await group.locator('.bh-chart-tooltip').innerText(), /Ingresos/);
  assert.match(await group.locator('.bh-chart-tooltip').innerText(), /482,350\.00/);
  await page.mouse.move(0, 0);
  const focus = group.locator('.recharts-surface').first();
  await focus.focus();
  await page.keyboard.press('ArrowRight');
  await group.locator('.bh-chart-tooltip').waitFor();
  const keyboardTooltip = await group.locator('.bh-chart-tooltip').innerText();
  assert.match(keyboardTooltip, /Ingresos/);
  await group.locator('summary').focus();
  await page.keyboard.press('Enter');
  assert.match(await group.getByRole('table').innerText(), /482,350\.00/);
  await page.keyboard.press('Enter');
  assert.equal(await group.getByRole('table').count(), 0);

  await page.screenshot({ path: join(evidence, 'charts-wide.png'), fullPage: true });
  const widths = [];
  for (const width of [804, 560, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForFunction(() => {
      const el = document.querySelector('.bh-chart-plot');
      return el.clientWidth === el.querySelector('svg').clientWidth;
    });
    const size = await page.evaluate(() => ({
      view: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
      plots: Array.from(document.querySelectorAll('.bh-chart-plot'), node => Math.round(node.getBoundingClientRect().width)),
    }));
    assert.equal(size.view, width);
    assert.equal(size.scroll, width);
    assert.equal(size.plots.length, 7);
    assert.ok(size.plots.every(value => value > 0));
    widths.push(size);
  }
  await page.screenshot({ path: join(evidence, 'charts-320.png'), fullPage: true });
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, []);
  const result = { status: 'PASS', html_sha256: createHash('sha256').update(await readFile(html)).digest('hex'),
    browser: browser.version(), types, markCounts, themeChecks, keyboardTooltip, widths, errors, requests,
    relocated_file: true, pointer_tooltip: 'PASS', keyboard_tooltip: 'PASS', data_table_keyboard: 'PASS' };
  await writeFile(join(evidence, 'chrome.json'), JSON.stringify(result, null, 2) + '\n');
  console.log('PASS', types.length, 'variantes, cuatro temas y HTML local sin red');
} finally {
  if (browser) await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
