// Section Header v2.0.0 · Ejecutar tras `pnpm build`: node tests/section-header.browser.mjs
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('out');
const types = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.svg':'image/svg+xml'};
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + sep)) {response.writeHead(403).end();return;}
  try {
    const body = await readFile(file);
    response.writeHead(200, {'Content-Type': types[extname(file)] ?? 'application/octet-stream'});
    response.end(body);
  } catch {response.writeHead(404).end();}
});
let browser;
try {
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({headless:true, channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome'});
  const context = await browser.newContext({viewport:{width:1600,height:950}});
  const page = await context.newPage();
  await page.goto(origin);
  await page.evaluate(() => document.fonts.ready);
  const demo = page.locator('fieldset').filter({hasText:'Atributos de encendido y apagado'}).locator('xpath=..');
  const header = demo.locator('[data-blueheart=section-header]').first();
  const toggle = name => demo.getByRole('checkbox', {name, exact:true}).click();
  const parts = () => header.evaluate(el => Object.fromEntries(['context','route','status','description','metadata','updated','actions','inputs']
    .map(name => [name, !!el.querySelector('.bh-section-header-' + name)])));
  const style = await header.evaluate(el => {const s = getComputedStyle(el);return [s.padding, s.borderRadius, s.borderBottomWidth, s.borderTopWidth, s.borderBottomColor, s.backgroundColor, s.rowGap];});
  assert.deepEqual(style, ['0px 0px 32px','0px','1px','0px','rgb(226, 232, 240)','rgba(0, 0, 0, 0)','16px']);
  assert.ok(Object.values(await parts()).every(Boolean));
  assert.deepEqual(await header.locator('.bh-section-header-inputs input').evaluateAll(all => all.map(el => el.closest('.bh-input-field').getBoundingClientRect().height)), [40,40,40,40,40]);
  // Orden del DOM: ruta, estado, título, acciones, filtros.
  assert.deepEqual(await header.evaluate(el => [...el.querySelectorAll('.bh-section-header-route,.bh-section-header-status,h3,.bh-section-header-updated,.bh-section-header-actions,.bh-section-header-inputs')]
    .map(n => n.tagName === 'H3' ? 'title' : n.className.replace('bh-section-header-',''))), ['route','status','title','updated','actions','inputs']);
  // Acciones y filtros son independientes.
  await toggle('Acciones generales');
  assert.deepEqual([(await parts()).actions,(await parts()).inputs], [false,true]);
  await toggle('Acciones generales'); await toggle('Filtros');
  assert.deepEqual([(await parts()).actions,(await parts()).inputs], [true,false]);
  // Las regiones vacías se retiran y el título ocupa el ancho.
  await toggle('Ruta');
  assert.deepEqual([(await parts()).context,(await parts()).status], [true,true]);
  const badge = await header.locator('.bh-section-header-status').boundingBox(), box = await header.boundingBox();
  assert.ok(Math.abs(badge.x + badge.width - box.x - box.width) < 1);
  await toggle('Estado'); await toggle('Actualización'); await toggle('Acciones generales'); await toggle('Descripción');
  assert.ok(Object.values(await parts()).every(value => !value));
  assert.equal((await header.locator('.bh-section-header-heading').boundingBox()).width, box.width);
  const minimal = (await header.boundingBox()).height;
  assert.ok(Math.abs(minimal - 66) <= 1, `mínima ${minimal}`);
  await toggle('Mostrar el logo en lugar del título');
  const logo = await header.getByRole('img', {name:'Beni', exact:true}).boundingBox();
  assert.deepEqual([logo.width, logo.height], [65,24]);
  assert.equal(await header.getByRole('heading', {name:'Beni', level:3}).count(), 1);
  assert.ok(Math.abs((await header.boundingBox()).height - 57) <= 1);
  for (const name of ['Mostrar el logo en lugar del título','Ruta','Estado','Descripción','Actualización','Acciones generales','Filtros']) await toggle(name);
  const narrow = page.locator('#demo-section-start [data-blueheart=section-header]');
  assert.equal(await narrow.evaluate(el => el.scrollWidth <= el.clientWidth), true);
  assert.equal(await narrow.locator('.bh-section-header-status > *').count(), 2);
  const axe = await new AxeBuilder({page}).include('#demo-section-start').analyze();
  assert.deepEqual(axe.violations.map(v => v.id), []);
  if (process.env.SHOTS) {
    await header.screenshot({path:process.env.SHOTS + '/web-complete.png'});
    await narrow.screenshot({path:process.env.SHOTS + '/web-narrow.png'});
    await page.locator('[data-blueheart=app-shell]').first().screenshot({path:process.env.SHOTS + '/web-shell.png'});
  }
  console.log('Section Header v2.0.0: PASS');
} finally {
  await browser?.close();
  server.close();
}
