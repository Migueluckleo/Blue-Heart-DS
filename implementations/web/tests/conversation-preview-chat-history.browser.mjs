import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { chromium } from '@playwright/test';

const out=resolve('out');
const qa=resolve('../../output/qa/conversation-preview-chat-history-2026-12-04');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  const pathname = new URL(req.url,'http://localhost').pathname;
  const file=resolve(out,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(out+sep)){res.writeHead(403).end();return;}
  try{res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream'});res.end(await readFile(file));}
  catch{res.writeHead(404).end();}
});
const section=(page,name)=>page.getByRole('heading',{name,exact:true}).locator('..');
const near=(a,b)=>assert.ok(Math.abs(a-b)<.25,`${a} ≠ ${b}`);
let browser;
try {
  await mkdir(qa,{recursive:true});
  await new Promise((done,fail)=>server.listen(0,'127.0.0.1',done).once('error',fail));
  const origin=`http://127.0.0.1:${server.address().port}`;
  browser=await chromium.launch({channel:'chrome',headless:true});
  const page=await browser.newPage({viewport:{width:1100,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
  await page.goto(origin);
  await page.evaluate(()=>document.fonts.ready);

  const response=section(page,'Conversation Response');
  const preview=response.locator('[data-blueheart=conversation-response-preview]');
  const previewMetrics=[];
  for(const width of [1100,600,360]){
    await page.setViewportSize({width,height:900});
    for(const agent of ['BENI','NAVI']){
      await response.getByRole('combobox',{name:'Agente de respuesta'}).selectOption(agent);
      assert.equal(await response.locator('[data-blueheart=conversation-response]').getAttribute('data-agent'),agent);
      const metrics=await preview.evaluate(el=>{
        const children=[el.querySelector('svg'),el.querySelector('p'),el.querySelector('[data-blueheart=badge]')];
        const [icon,title,badge]=children.map(node=>{
          const r=node.getBoundingClientRect();
          return {x:r.x,y:r.y,w:r.width,h:r.height,end:r.right};
        });
        const r=el.getBoundingClientRect(), row=children[1].parentElement;
        const style=getComputedStyle(el);
        return {icon,title,badge,root:{x:r.x,w:r.width,h:r.height,end:r.right},font:getComputedStyle(children[1]).fontFamily,
          row:getComputedStyle(row).flexDirection,wrap:getComputedStyle(row).flexWrap,
          panelPadding:style.paddingLeft,panelBorder:style.borderLeftWidth,focusables:el.querySelectorAll('button,a,[tabindex]').length};
      });
      assert.equal(metrics.row,'row');
      assert.equal(metrics.wrap,'nowrap');
      near(metrics.title.y,metrics.badge.y);
      near(metrics.badge.x-metrics.title.end,8);
      near(metrics.title.x-metrics.icon.end,16);
      near(metrics.badge.w,previewMetrics[0]?.badge.w??metrics.badge.w);
      near(metrics.icon.w,24);
      near(metrics.badge.h,24);
      near(metrics.root.end-metrics.badge.end,17);
      near(metrics.root.h,Math.max(metrics.title.h,metrics.badge.h)+34);
      assert.match(metrics.font,/Manrope/);
      assert.equal(metrics.panelPadding,'16px');
      assert.equal(metrics.panelBorder,'1px');
      assert.equal(metrics.focusables,0);
      previewMetrics.push({width,agent,...metrics});
    }
  }
  assert.ok(previewMetrics.at(-1).title.h>previewMetrics[0].title.h);
  await response.getByRole('checkbox',{name:'Mostrar previews'}).uncheck();
  assert.equal(await preview.count(),0);
  await response.getByRole('checkbox',{name:'Mostrar previews'}).check();

  const demo=page.locator('#demo-chat-history-item');
  const history=demo.locator('[data-blueheart=chat-history-item]');
  const notification=demo.getByRole('checkbox',{name:'Mostrar notificación'});
  const dot=history.locator('[data-blueheart=dot]');
  const title=history.getByRole('button',{name:'Reembolsos de gastos de viaje'});
  const dotMetrics=[];
  await page.setViewportSize({width:720,height:900});
  for(const theme of ['Contable','Administrativo','Servicios','Personas']){
    await page.getByRole('combobox',{name:'Tema',exact:true}).selectOption(theme);
    assert.equal(await dot.count(),0);
    const before=await history.evaluate(n=>[n.offsetWidth,n.offsetHeight,n.querySelector('button').offsetWidth]);
    await notification.focus();
    await page.keyboard.press('Space');
    await dot.waitFor();
    const m=await dot.evaluate(n=>{
      const r=n.getBoundingClientRect(), host=n.closest('[data-blueheart=chat-history-item]'), h=host.getBoundingClientRect();
      const s=getComputedStyle(n);
      return {w:r.width,h:r.height,top:r.top-h.top,end:h.right-r.right,hidden:n.getAttribute('aria-hidden'),
        box:[host.offsetWidth,host.offsetHeight,host.querySelector('button').offsetWidth],
        color:s.backgroundColor,outline:s.outlineWidth,outlineColor:s.outlineColor,
        pointer:getComputedStyle(n.parentElement).pointerEvents,position:getComputedStyle(n.parentElement).position};
    });
    assert.equal(await dot.getAttribute('data-type'),'notification');
    assert.equal(m.hidden,'true');
    assert.equal(m.outline,'1px');
    assert.equal(m.position,'absolute');
    assert.equal(m.pointer,'none');
    near(m.w,8);
    near(m.h,8);
    near(m.top,4);
    near(m.end,4);
    assert.deepEqual(m.box,before);
    await page.keyboard.press('Tab');
    assert.equal(await title.evaluate(n=>n===document.activeElement&&n.matches(':focus-visible')),true);
    await page.keyboard.press('Enter');
    assert.equal(await title.getAttribute('aria-current'),'true');
    assert.equal(await dot.isVisible(),true);
    await page.keyboard.press('Enter');
    assert.equal(await title.getAttribute('aria-current'),null);
    await notification.uncheck();
    assert.equal(await dot.count(),0);
    dotMetrics.push({theme,...m});
  }
  assert.deepEqual(errors,[]);
  const result={status:'PASS',preview:previewMetrics,dot:dotMetrics,pageErrors:errors,browser:browser.version()};
  await writeFile(resolve(qa,'browser.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({status:result.status,previewMeasurements:previewMetrics.length,dotThemes:dotMetrics.length}));
} finally {
  await browser?.close();
  server.close();
}

