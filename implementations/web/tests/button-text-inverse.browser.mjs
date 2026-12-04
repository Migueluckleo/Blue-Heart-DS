import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { build } from 'esbuild';

const read = async path => JSON.parse(await readFile(path, 'utf8'));
const contract = await read('../../specs/data/button.text-inverse.v1.0.0.json');
const reference = await read('../../sources/figma-snapshots/button-text-inverse-2026-12-04/source.json');
const byID = new Map(reference.variables.map(v => [v[0], v]));
const byName = new Map(reference.variables.map(v => [v[1], v]));
const rgbFor = (name, mode) => {
  if (!name) return 'rgba(0, 0, 0, 0)';
  const sem = byID.get(byName.get(name)[10][mode].id);
  const rgb = Object.values(byID.get(Object.values(sem[10])[0].id)[10])[0];
  return 'rgb(' + ['r', 'g', 'b'].map(c => Math.round(rgb[c] * 255)).join(', ') + ')';
};
const luminance = rgb => rgb.match(/\d+/g).slice(0,3).map(Number).map(c => c / 255)
  .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
  .reduce((sum,c,i) => sum + c * [.2126,.7152,.0722][i], 0);
const contrast = (fg,bg) => {
  const a = luminance(fg), b = luminance(bg);
  return (Math.max(a,b)+.05) / (Math.min(a,b)+.05);
};

const app = await build({
  stdin: {
    loader:'tsx', resolveDir:process.cwd(),
    contents:`
      import {useState} from 'react';
      import {createRoot} from 'react-dom/client';
      import {XIcon} from '@phosphor-icons/react/dist/csr/X';
      import {Button} from './src/components/button';
      const rows = ${JSON.stringify(contract.variants)};
      function Demo() {
        const [clicks,setClicks] = useState(0);
        const [loading,setLoading] = useState(false);
        return <>
          <div id="matrix" style={{display:'grid', gridTemplateColumns:'repeat(3, max-content)', gap:20, padding:24}}>
            {rows.map(({size,state},index) => <Button key={index} id={'spec-'+index} variant="text" surface="inverse"
              label="Deshacer" loadingLabel="Deshaciendo…" size={size} showLeftIcon showRightIcon
              loading={state==='loading'} disabled={state==='disabled'}
              previewState={state==='loading'||state==='disabled'?undefined:state}/>)}
          </div>
          <div style={{display:'flex', gap:18,padding:24}}>
            <Button id="live" variant="text" surface="inverse" label="Deshacer cambio" loadingLabel="Deshaciendo…"
              showLeftIcon leftIcon={{component:XIcon}} loading={loading}
              onClick={() => {setClicks(clicks+1);setLoading(true)}}/>
            <Button id="reset" label="Terminar carga" onClick={() => setLoading(false)}/>
            <Button id="disabled" variant="text" surface="inverse" label="No disponible" disabled
              onClick={() => setClicks(clicks+1)}/>
            <Button id="default" variant="text" label="Text base"/>
            <Button id="primary" surface="inverse" label="Principal"/>
          </div>
          <output id="clicks" style={{color:'white'}}>{clicks}</output>
        </>;
      }
      createRoot(document.getElementById('root')).render(<Demo />);
    `,
  },
  bundle:true, write:false, jsx:'automatic', format:'iife',
  define:{'process.env.NODE_ENV':'"production"'},
});
const built = resolve('out/_next/static');
const styles = (await readdir(built, {recursive:true})).filter(name => name.endsWith('.css'));
assert.ok(styles.length,'Compile the web catalogue first.');

const qa = resolve('../../output/qa/button-text-inverse-2026-12-04');
await mkdir(qa,{recursive:true});
const browser = await chromium.launch({channel:'chrome',headless:true});
try {
  const page = await browser.newPage({viewport:{width:860,height:650}});
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>route.abort());
  await page.setContent('<main id="root" style="background:var(--neutral-maximum)"></main>');
  for (const style of styles) {
    let css = await readFile(resolve(built,style),'utf8');
    for (const [url,file] of css.matchAll(/url\((\/_next\/static\/media\/manrope[^)]*\.woff2)\)/g)) {
      const bytes = await readFile(resolve('out','.'+file));
      css = css.replaceAll(url, `url(data:font/woff2;base64,${bytes.toString('base64')})`);
    }
    await page.addStyleTag({content:css});
  }
  await page.addScriptTag({content:app.outputFiles[0].text});
  await page.locator('#spec-17').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  assert.ok(await page.evaluate(()=>[...document.fonts].some(face=>face.family.includes('Manrope')&&face.status==='loaded')));
  const themes = ['Contable','Administrativo','Servicios','Personas'];
  const findings = [];
  for (const [index,theme] of themes.entries()) {
    const mode = '6:' + (20+index);
    await page.locator('#root').evaluate((n,name)=>{n.dataset.dsTheme=name.toLowerCase()},theme);
    const metrics = await page.locator('#matrix button').evaluateAll(nodes=>nodes.map(n=>{
      const s = getComputedStyle(n);
      const ring = getComputedStyle(n,'::after');
      const active = n.querySelector('.bh-button-layer:not([data-inactive])');
      const loader = active.querySelector('.bh-loader');
      return {
        h:n.offsetHeight, font:s.fontFamily, fontsize:s.fontSize, color:getComputedStyle(active.lastElementChild).color,
        background:s.backgroundColor, host:getComputedStyle(document.getElementById('root')).backgroundColor,
        state:n.dataset.state, surface:n.dataset.surface, disabled:n.disabled, busy:n.getAttribute('aria-busy'),
        icons:[...active.querySelectorAll('.bh-button-icon')].map(g=>[g.offsetWidth,getComputedStyle(g).color]),
        ring:[ring.content,ring.borderTopWidth,ring.borderTopColor,ring.borderTopLeftRadius],
        loader:loader?[loader.dataset.size,loader.dataset.color,getComputedStyle(loader.querySelector('.bh-loader-arc')).stroke]:null,
      };
    }));
    assert.equal(metrics.length,18);
    for (const [i,v] of contract.variants.entries()) {
      const m = metrics[i], reason = `${theme} ${v.size} ${v.state}`;
      assert.equal(m.state,v.state,reason);
      assert.equal(m.surface,'inverse',reason);
      assert.equal(m.h,v.heightPx,reason);
      assert.match(m.font,/Manrope/);
      assert.equal(m.fontsize,`${v.fontSizePx}px`,reason);
      assert.equal(m.color,rgbFor(v.paints.label,mode),reason);
      assert.equal(m.background,rgbFor(v.paints.background,mode),reason);
      assert.equal(m.disabled,v.state==='disabled',reason);
      assert.equal(m.busy,v.loader?'true':null,reason);
      if (v.paints.focus) assert.deepEqual(m.ring,['""','2px',rgbFor(v.paints.focus,mode),'12px'],reason);
      else assert.equal(m.ring[0],'none',reason);
      if (v.loader) {
        assert.deepEqual(m.icons,[],reason);
        assert.deepEqual(m.loader,[v.loader.variant.split(',')[0].split('=')[1],'on-color',rgbFor('loader/color/stroke/inverse',mode)],reason);
      } else {
        assert.equal(m.loader,null,reason);
        const icon = [{small:16,medium:20,large:24}[v.size],rgbFor(v.paints.icon,mode)];
        assert.deepEqual(m.icons,[icon,icon],reason);
      }
      if (!m.disabled) {
        const ratio = contrast(m.color,v.paints.background?m.background:m.host);
        if (ratio<4.5) findings.push({theme,size:v.size,state:v.state,ratio});
      }
    }
  }
  assert.equal(findings.length,3);
  assert.ok(findings.every(x=>x.theme==='Administrativo'&&x.state==='pressed'&&x.ratio>4.4&&x.ratio<4.5));
  await page.locator('#root').evaluate(n=>{n.dataset.dsTheme='contable'});
  const live = page.locator('#live');
  const waitState = state => page.waitForFunction(state=>document.querySelector('#live').dataset.state===state,state);
  await live.hover();
  await waitState('hover');
  await page.mouse.down();
  await waitState('pressed');
  await page.mouse.move(850,640);
  await page.mouse.up();
  // Start before the three disabled cells so Tab enters the interactive inverse button.
  await page.locator('#spec-14').focus();
  await page.keyboard.press('Tab');
  await waitState('focus');
  const restingWidth = await live.evaluate(n=>n.offsetWidth);
  await page.keyboard.press('Space');
  await waitState('loading');
  assert.equal(await live.getAttribute('aria-busy'),'true');
  assert.equal(await live.evaluate(n=>n.offsetWidth),restingWidth);
  await page.keyboard.press('Enter');
  await page.locator('#disabled').evaluate(n=>n.click());
  assert.equal(await page.locator('#clicks').textContent(),'1');
  await page.getByRole('button',{name:'Terminar carga'}).click();
  await waitState('default');
  assert.equal(await page.locator('#default').getAttribute('data-surface'),'default');
  assert.equal(await page.locator('#primary').getAttribute('data-surface'),'default');
  assert.deepEqual(errors,[]);
  await page.screenshot({path:resolve(qa,'button-text-inverse.png')});
  const report={status:'PASS',contrastStatus:'SOURCE_LIMITATION',matrixTotal:72,themes,contrastFindings:findings,
    interactions:['hover','pressed','keyboardFocus','Space','loadingWidth','duplicateActivationBlocked','nativeDisabled'],
    browser:browser.version(),network:'BLOCKED',errors};
  await writeFile(resolve(qa,'browser.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
}

