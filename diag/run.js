const { chromium, devices } = require('playwright');
const fs = require('fs');
const HOOK = `globalThis.__hm=function(f,dom,kind,a,b){try{var names=[];var x=f;var n=0;while(x&&n<40){var t=x.type;var nm=typeof t==='string'?t:(t&&(t.displayName||t.name))||(x.tag+'');var p=x.memoizedProps||x.pendingProps||{};var fn=p['data-framer-name']||p.name||'';names.push(nm+(fn?'['+fn+']':'')+(p.className&&typeof p.className==='string'?'.'+p.className.slice(0,40):''));x=x.return;n++}var d=dom&&dom.outerHTML?dom.outerHTML.slice(0,400):(dom&&dom.nodeType===3?'#text:'+dom.data.slice(0,200):String(dom));console.log('[HM] '+kind+' fiber='+names.join(' < ')+' || dom='+d+(a!==undefined?' || server='+String(a).slice(0,200)+' || client='+String(b).slice(0,200):''))}catch(e){console.log('[HM] hook err '+e)}};`;
function patch(src){
  let c=0;
  src=src.replace('if(!da(e,t)){if(fa(e))throw Error(w(418))',()=>{c++;return 'if(!da(e,t)){if(fa(e))throw(globalThis.__hm&&globalThis.__hm(e,t,"claim-mismatch"),Error(w(418)))'});
  src=src.replace('}else{if(fa(e))throw Error(w(418))',()=>{c++;return '}else{if(fa(e))throw(globalThis.__hm&&globalThis.__hm(e,null,"no-server-node"),Error(w(418)))'});
  src=src.replace('if(fa(e))throw ga(),Error(w(418))',()=>{c++;return 'if(fa(e))throw(globalThis.__hm&&globalThis.__hm(e,t,"extra-server-node"),ga(),Error(w(418)))'});
  src=src.replace('if(t=Li(t),Li(e)!==t&&n)throw Error(w(425))',()=>{c++;return 'if(t=Li(t),Li(e)!==t&&n)throw(globalThis.__hm&&globalThis.__hm(null,null,"text",e,t),Error(w(425)))'});
  return [src,c];
}
(async()=>{
  const b = await chromium.launch();
  const pages=['/','/about','/projects','/fun-facts','/contact'];
  try{ const sm=await (await fetch('https://mattsdesign.com/sitemap.xml')).text(); for(const m of sm.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)) if(!pages.includes(m[1])) pages.push(m[1]); }catch(e){}
  const out=[];
  for (const mode of ['desktop','phone','desktop-reduced']) for (const p of pages) {
    const ctx = await b.newContext(mode==='phone'?{...devices['iPhone 13']}:{viewport:{width:1440,height:900},reducedMotion:mode==='desktop-reduced'?'reduce':'no-preference'});
    await ctx.addInitScript(HOOK);
    let patched=0;
    await ctx.route(/react\.[^/]+\.mjs$/, async r=>{const res=await r.fetch();let [s,c]=patch(await res.text());patched+=c;await r.fulfill({response:res,body:s,headers:{...res.headers(),'content-type':'text/javascript'}})});
    const pg = await ctx.newPage(); const logs=[];
    pg.on('console',m=>{const t=m.text(); if(/\[HM\]|recoverable|error #|Minified/i.test(t)) logs.push(m.type()+': '+t.slice(0,1500))});
    pg.on('pageerror',e=>logs.push('pageerror: '+String(e).slice(0,500)));
    try{ await pg.goto('https://mattsdesign.com'+p,{waitUntil:'load',timeout:60000}); await pg.waitForTimeout(6000);}catch(e){logs.push('nav: '+e)}
    out.push(`## ${mode} ${p} (patched ${patched})\n`+logs.join('\n'));
    await ctx.close();
  }
  fs.writeFileSync('diag/result.md', out.join('\n\n'));
  await b.close();
})();
// rerun Mon Dec 14 22:54:04 UTC 2026
