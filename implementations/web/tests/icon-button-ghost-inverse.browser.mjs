import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { build } from 'esbuild';

const read = async path => JSON.parse(await readFile(path, 'utf8'));
const inverse = await read('../../specs/data/icon-button.ghost-inverse.v1.0.0.json');
const source = await read('../../sources/figma-snapshots/icon-button-ghost-inverse-2026-12-04/source.json');
const vars = new Map(source.vars.map(v => [v.id, v]));
const byName = new Map(source.vars.map(v => [v.n, v]));
const themes = ['Contable', 'Administrativo', 'Servicios', 'Personas'];
const color = (name, mode) => {
  if (!name) return 'rgba(0, 0, 0, 0)';
  const alias = byName.get(name).val[mode].id;
  const primitive = vars.get(Object.values(vars.get(alias).val)[0].id);
  const rgb = Object.values(primitive.val)[0];
  return 'rgb(' + ['r', 'g', 'b'].map(c => Math.round(rgb[c] * 255)).join(', ') + ')';
};

const app = await build({
  stdin: {
    loader: 'tsx', resolveDir: process.cwd(),
    contents: `
      import { useState } from 'react';
      import { createRoot } from 'react-dom/client';
      import { XIcon } from '@phosphor-icons/react/dist/csr/X';
      import { IconButton } from './src/components/icon-button';
      const rows = ${JSON.stringify(inverse.variants)};
      function Demo() {
        const [selected, setSelected] = useState(false);
        return <>
          <div id="matrix" style={{display:'grid',gridTemplateColumns:'repeat(6, minmax(50px, 1fr))',gap:24,padding:24}}>
            {rows.map(({size, selected, state}, index) =>
              <IconButton key={index} id={'spec-'+index} variant="ghost" surface="inverse"
                label={size + ' ' + selected + ' ' + state} size={size} selected={selected}
                showBadge badgeCount="7" disabled={state==='disabled'}
                previewState={state==='disabled'?undefined:state}/>)}
          </div>
          <div id="live" style={{display:'flex',gap:16,padding:24}}>
            <IconButton id="toggle" variant="ghost" surface="inverse" icon={XIcon} label="Alternar avisos"
              selected={selected} onClick={() => setSelected(value => !value)}/>
            <IconButton id="disabled" variant="ghost" surface="inverse" label="Avisos no disponibles" disabled/>
            <IconButton id="plain" variant="ghost" label="Ghost predeterminado"/>
            <IconButton id="primary" variant="primary" surface="inverse" label="Acción principal"/>
          </div>
        </>;
      }
      createRoot(document.getElementById('root')).render(<Demo />);
    `,
  },
  bundle: true, write: false, jsx: 'automatic', format: 'iife',
  define: {'process.env.NODE_ENV': '"production"'},
});
const built = resolve('out/_next/static');
const styles = (await readdir(built, {recursive:true})).filter(name => name.endsWith('.css'));
assert.ok(styles.length, 'The production build must include compiled CSS');

const qa = resolve('../../output/qa/icon-button-ghost-inverse-2026-12-04');
await mkdir(qa, {recursive:true});
const browser = await chromium.launch({channel:'chrome', headless:true});
try {
  const page = await browser.newPage({viewport:{width:720,height:580}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.abort());
  await page.setContent('<main id="root" style="background:var(--neutral-maximum)"></main>');
  for (const file of styles) {
    await page.addStyleTag({content:await readFile(resolve(built,file),'utf8')});
  }
  await page.addScriptTag({content:app.outputFiles[0].text});
  await page.locator('#spec-29').waitFor();
  for (const [index, theme] of themes.entries()) {
    await page.locator('#root').evaluate((root, name) => root.dataset.dsTheme=name.toLowerCase(), theme);
    const metrics = await page.locator('#matrix button').evaluateAll(buttons=>buttons.map(el=>{
      const style = getComputedStyle(el);
      const glyph = el.querySelector('svg').getBoundingClientRect();
      const ring = getComputedStyle(el,'::after');
      return {
        size:[el.offsetWidth,el.offsetHeight], glyph:[glyph.width,glyph.height], color:style.color,
        background:style.backgroundColor, pseudo:ring.content, ring:ring.borderTopColor, width:ring.borderTopWidth,
        focusBox:ring.width, state:el.dataset.state, pressed:el.getAttribute('aria-pressed'), disabled:el.disabled,
        surface:el.dataset.surface, dot:el.querySelector('.bh-icon-button-badge').textContent.trim(),
      };
    }));
    assert.equal(metrics.length,30);
    for (const [i, row] of inverse.variants.entries()) {
      const label = `${theme} ${row.size} ${row.selected} ${row.state}`;
      const m = metrics[i], {controlPx, iconPx, state, paints} = row;
      assert.deepEqual(m.size, [controlPx,controlPx], label);
      assert.deepEqual(m.glyph, [iconPx,iconPx], label);
      assert.equal(m.color,color(paints.glyphColor,`6:${20+index}`),label);
      assert.equal(m.background,color(paints.fill,`6:${20+index}`),label);
      assert.equal(m.state,state,label);
      assert.equal(m.pressed,String(row.selected),label);
      assert.equal(m.disabled,state==='disabled',label);
      assert.equal(m.surface,'inverse',label);
      assert.equal(m.dot,row.size==='small'?'':'7',label);
      if (paints.focus) {
        assert.equal(m.ring,color(paints.focus,`6:${20+index}`),label);
        assert.equal(m.width,'2px',label);
        assert.equal(m.focusBox,`${controlPx+8}px`,label);
      } else {
        assert.equal(m.pseudo,'none',label);
      }
    }
  }
  await page.locator('#root').evaluate(root => root.dataset.dsTheme='contable');
  const toggle = page.getByRole('button', {name:'Alternar avisos'});
  const state = value => page.waitForFunction(value => document.querySelector('#toggle').dataset.state===value, value);
  await toggle.hover();
  await state('hover');
  await page.mouse.down();
  await state('pressed');
  await page.mouse.up();
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await page.mouse.move(2,570);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await state('focus');
  await page.keyboard.press('Space');
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  assert.equal(await page.locator('#disabled').isDisabled(),true);
  assert.equal(await page.locator('#plain').getAttribute('data-surface'),'default');
  assert.equal(await page.locator('#primary').getAttribute('data-surface'),'default');
  assert.deepEqual(errors,[]);
  await page.screenshot({path:resolve(qa,'ghost-inverse.png')});
  const result = {status:'PASS', themes, matrixPerTheme:30, matrixTotal:120,
    checks:['colors against Figma primitive RGBA','control and icon size','focus box/stroke','selection and disabled',
      'Dot per size','pointer hover and press','keyboard focus and Space','default surface compatibility'],
    browserVersion:browser.version(), network:'BLOCKED', pageErrors:errors};
  await writeFile(resolve(qa,'browser.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
} finally {
  await browser.close();
}

