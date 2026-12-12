const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs=[]; p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>{ if(m.type()==='error') errs.push(m.text())});
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  const enhanced = await p.$$eval('img[data-mt-lb]', a=>a.map(i=>i.alt||'(empty)'));
  console.log('enhanced', enhanced);
  // keyboard open
  await p.keyboard.press('Tab'); 
  let f = await p.evaluate(()=>document.activeElement.getAttribute('aria-label'));
  console.log('first tab focus', f);
  await p.keyboard.press('Enter'); await p.waitForTimeout(600);
  console.log('dialog?', await p.evaluate(()=>!!document.querySelector('.mtlb[role=dialog]')), 'focus', await p.evaluate(()=>document.activeElement.getAttribute('aria-label')), 'src', await p.$eval('.mtlb-img', i=>i.src));
  await p.screenshot({path:'d1.png'});
  // tab cycle
  const seq=[]; for(let i=0;i<8;i++){ await p.keyboard.press('Tab'); seq.push(await p.evaluate(()=>document.activeElement.getAttribute('aria-label')||document.activeElement.tagName)); }
  console.log('tab seq', seq);
  // zoom by key
  await p.keyboard.press('+'); await p.keyboard.press('+'); await p.waitForTimeout(400);
  console.log('zoom', await p.$eval('.mtlb-zoom', e=>e.textContent), await p.$eval('.mtlb-img', i=>i.style.transform));
  await p.screenshot({path:'d2.png'});
  // drag pan
  await p.mouse.move(720,450); await p.mouse.down(); await p.mouse.move(900,500,{steps:5}); await p.mouse.up();
  console.log('after drag', await p.$eval('.mtlb-img', i=>i.style.transform));
  // wheel zoom
  await p.mouse.move(500,300); await p.mouse.wheel(0,-400); await p.waitForTimeout(200);
  console.log('after wheel', await p.$eval('.mtlb-zoom', e=>e.textContent));
  await p.keyboard.press('0'); await p.waitForTimeout(300);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400);
  console.log('count', await p.$eval('.mtlb-count', e=>e.textContent), 'cap', await p.$eval('.mtlb-cap', e=>e.textContent+'|'+e.style.display));
  // double click to zoom
  await p.mouse.click(720,420); await p.mouse.click(720,420); await p.waitForTimeout(500);
  console.log('dbl zoom', await p.$eval('.mtlb-zoom', e=>e.textContent));
  await p.screenshot({path:'d3.png'});
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  console.log('closed', await p.evaluate(()=>!document.querySelector('.mtlb')), 'focus back', await p.evaluate(()=>document.activeElement.getAttribute('aria-label')), 'overflow', await p.evaluate(()=>document.documentElement.style.overflow));
  // click backdrop closes
  await p.click('img[alt="Orange wireframes"]'); await p.waitForTimeout(500);
  await p.mouse.click(30,450); await p.waitForTimeout(700);
  console.log('backdrop closes', await p.evaluate(()=>!document.querySelector('.mtlb')));
  // link image not intercepted
  console.log('errors', errs);
  // phone
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const m = await ctx.newPage(); await m.goto('http://localhost:8765/index.html'); await m.waitForTimeout(1200);
  await m.tap('img[alt^="Purple"]'); await m.waitForTimeout(800);
  await m.screenshot({path:'m1.png'});
  // pinch via CDP
  const cdp = await ctx.newCDPSession(m);
  await cdp.send('Input.synthesizePinchGesture',{x:195,y:380,scaleFactor:2.5,relativeSpeed:300,gestureSourceType:'touch'});
  await m.waitForTimeout(500);
  console.log('pinch', await m.$eval('.mtlb-zoom', e=>e.textContent), await m.$eval('.mtlb-img', i=>i.style.transform));
  await m.screenshot({path:'m2.png'});
  await b.close();
})();
