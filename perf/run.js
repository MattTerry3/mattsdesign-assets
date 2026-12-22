// Profiles the live site: load, idle, scroll, timeline hover and chevrons. Writes perf/result.md
const { chromium, devices } = require('playwright');
const fs = require('fs');
const SITE = process.env.SITE || 'https://mattsdesign.com';
const NO_GL = `(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){if(/webgl/i.test(t))return null;return g.call(this,t,...a)}})();`;
const PROBE = `(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([e.startTime,e.duration])}).observe({type:'longtask',buffered:true})}catch(e){}
window.__lcp=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch(e){}
window.__cls=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(e){}
let raf=0;window.__frames=null;window.__fstart=()=>{window.__frames=[];let last=performance.now();const f=t=>{if(!window.__frames)return;window.__frames.push(t-last);last=t;raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
window.__fstop=()=>{const a=window.__frames||[];window.__frames=null;cancelAnimationFrame(raf);return a};
const ra=window.requestAnimationFrame.bind(window);window.__rafCount=0;window.requestAnimationFrame=function(cb){window.__rafCount++;return ra(cb)};})();`;
const q = (a, p) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))] };
const frameStats = a => { a = a.slice(2); const n = a.length || 1; return { frames: a.length, fps: +(1000 / (a.reduce((x, y) => x + y, 0) / n)).toFixed(1), p50: +q(a, .5).toFixed(1), p95: +q(a, .95).toFixed(1), slow: +(100 * a.filter(x => x > 34).length / n).toFixed(1) } };
async function metrics(cdp) { const r = await cdp.send('Performance.getMetrics'); const o = {}; for (const m of r.metrics) o[m.name] = m.value; return o }
function delta(a, b, secs) { const k = ['TaskDuration', 'ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration']; const o = {}; for (const x of k) o[x.replace('Duration', '')] = +(100 * (b[x] - a[x]) / secs).toFixed(0) + '%'; o.layouts = b.LayoutCount - a.LayoutCount; o.styles = b.RecalcStyleCount - a.RecalcStyleCount; return o }
function profileTop(profile) {
  const self = new Map(), byUrl = new Map(); const dt = profile.timeDeltas; const counts = new Map();
  profile.samples.forEach((id, i) => counts.set(id, (counts.get(id) || 0) + (dt[i] || 0)));
  for (const n of profile.nodes) { const t = (counts.get(n.id) || 0) / 1000; if (!t) continue; const cf = n.callFrame; const u = (cf.url || '(native)').replace(/^https?:\/\/[^/]+/, '').replace(/\?.*/, '').slice(-60); const key = (cf.functionName || '(anon)') + ' @ ' + u + ':' + cf.lineNumber; self.set(key, (self.get(key) || 0) + t); byUrl.set(u, (byUrl.get(u) || 0) + t) }
  const top = m => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${v.toFixed(0)}ms  ${k}`);
  return { fn: top(self), url: top(byUrl) };
}
async function scrollThrough(pg, cdp, label, out) {
  const h = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  await pg.mouse.move(700, 450);
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start');
  const m0 = await metrics(cdp); const t0 = Date.now();
  await pg.evaluate(() => window.__fstart());
  const steps = Math.min(140, Math.ceil(h / 100));
  for (let i = 0; i < steps; i++) { await pg.mouse.wheel(0, 100); await pg.waitForTimeout(45) }
  await pg.waitForTimeout(600);
  for (let i = 0; i < Math.min(40, steps); i++) { await pg.mouse.wheel(0, -160); await pg.waitForTimeout(45) }
  await pg.waitForTimeout(400);
  const fr = await pg.evaluate(() => window.__fstop());
  const secs = (Date.now() - t0) / 1000; const m1 = await metrics(cdp);
  const { profile } = await cdp.send('Profiler.stop');
  out[label] = { ...frameStats(fr), main: delta(m0, m1, secs), secs: +secs.toFixed(1) };
  return profileTop(profile);
}
async function idle(pg, cdp, secs) {
  const m0 = await metrics(cdp); const r0 = await pg.evaluate(() => window.__rafCount); await pg.evaluate(() => window.__fstart());
  await pg.waitForTimeout(secs * 1000);
  const fr = await pg.evaluate(() => window.__fstop()); const m1 = await metrics(cdp); const r1 = await pg.evaluate(() => window.__rafCount);
  return { ...frameStats(fr), main: delta(m0, m1, secs), rafCallsPerSec: +((r1 - r0) / secs).toFixed(0) };
}
(async () => {
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pages = ['/', '/about', '/projects', '/fun-facts'];
  try { const sm = await (await fetch(SITE + '/sitemap.xml')).text(); const w = [...sm.matchAll(/<loc>https:\/\/[^/]+(\/work\/[^<]*)<\/loc>/g)].map(m => m[1]); if (w[0]) pages.push(w[0]) } catch (e) { }
  const md = [], json = {};
  const runs = [['desktop', false], ['phone', false], ['desktop-noWebGL', true]];
  for (const [mode, noGL] of runs) for (const p of (noGL ? ['/'] : pages)) {
    const ctx = await b.newContext(mode === 'phone' ? { ...devices['iPhone 13'] } : { viewport: { width: 1440, height: 900 } });
    if (noGL) await ctx.addInitScript(NO_GL);
    await ctx.addInitScript(PROBE);
    const pg = await ctx.newPage(); const cdp = await ctx.newCDPSession(pg);
    await cdp.send('Performance.enable');
    const reqs = []; pg.on('response', async r => { try { const s = (await r.request().sizes()).responseBodySize; reqs.push([r.url(), s, r.request().resourceType()]) } catch (e) { } });
    const res = { page: p, mode }; const t0 = Date.now(); let prof = null;
    try {
      await pg.goto(SITE + p, { waitUntil: 'load', timeout: 90000 }); res.loadMs = Date.now() - t0;
      await pg.waitForTimeout(8000);
      Object.assign(res, await pg.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] || {}; const fcp = (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || 0; const lt = window.__lt; return { fcp: Math.round(fcp), lcp: Math.round(window.__lcp), domContentLoaded: Math.round(n.domContentLoadedEventEnd || 0), cls: +window.__cls.toFixed(3), longTasks8s: lt.length, blocking8s: Math.round(lt.reduce((a, [s, d]) => a + Math.max(0, d - 50), 0)), canvases: document.querySelectorAll('canvas').length, domNodes: document.getElementsByTagName('*').length } }));
      const byType = {}; let total = 0; for (const [u, s, t] of reqs) { byType[t] = (byType[t] || 0) + s; total += s }
      res.kbTotal = Math.round(total / 1024); res.kbByType = Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)]));
      res.biggest = reqs.sort((a, b) => b[1] - a[1]).slice(0, 8).map(([u, s]) => Math.round(s / 1024) + 'KB ' + u.replace(/^https?:\/\//, '').slice(0, 90));
      res.idleTop = await idle(pg, cdp, 4);
      prof = await scrollThrough(pg, cdp, 'scroll', res);
      if (p === '/') {
        await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(800);
        // timeline hover
        const rows = await pg.$$('[data-framer-name="TL Row"]');
        const vis = []; for (const r of rows) if (await r.isVisible()) vis.push(r);
        if (vis.length && mode !== 'phone') {
          await vis[0].scrollIntoViewIfNeeded(); await pg.waitForTimeout(1500);
          const m0 = await metrics(cdp); await pg.evaluate(() => window.__fstart()); const t1 = Date.now();
          for (let k = 0; k < 3; k++) for (const r of vis.slice(0, 4)) { const bx = await r.boundingBox(); if (!bx) continue; await pg.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 6 }); await pg.waitForTimeout(250) }
          const fr = await pg.evaluate(() => window.__fstop()); res.hover = { ...frameStats(fr), main: delta(m0, await metrics(cdp), (Date.now() - t1) / 1000) };
        }
        // chevron close / reopen
        const folds = []; for (const f of await pg.$$('.mtl-fold')) if (await f.isVisible()) folds.push(f);
        if (folds.length) {
          const f = folds[0]; await f.scrollIntoViewIfNeeded(); await pg.waitForTimeout(1500);
          const timeIt = async () => { await pg.evaluate(() => window.__fstart()); const t = Date.now(); await f.click(); const ms = await pg.evaluate(() => new Promise(res => { const s = performance.now(); const yr = document.querySelector('.mtl-fold').closest('[data-framer-name="TL Year"]'); const chk = () => { const an = yr.getAnimations({ subtree: true }).filter(a => a.playState === 'running'); const rows = [...yr.querySelectorAll('[data-framer-name="TL Row"]')].filter(r => r.getClientRects().length); const hidden = rows.some(r => parseFloat(getComputedStyle(r).opacity) < 0.99); if (!an.length && (!hidden || yr.classList.contains('mtl-shut'))) res(Math.round(performance.now() - s)); else if (performance.now() - s > 6000) res(-1); else requestAnimationFrame(chk) }; requestAnimationFrame(chk) })); const fr = await pg.evaluate(() => window.__fstop()); return { settleMs: ms, wallMs: Date.now() - t, ...frameStats(fr) } };
          res.chevronClose = await timeIt(); await pg.waitForTimeout(700); res.chevronOpen = await timeIt();
        }
      }
    } catch (e) { res.error = String(e).slice(0, 300) }
    json[mode + ' ' + p] = res;
    md.push(`## ${mode} ${p}\n\`\`\`\n${JSON.stringify({ ...res, biggest: undefined }, null, 1)}\n\`\`\`\nBiggest downloads:\n${(res.biggest || []).map(x => '- ' + x).join('\n')}\n` + (prof ? `\nCPU during scroll, by file:\n${prof.url.map(x => '- ' + x).join('\n')}\n\nCPU during scroll, by function:\n${prof.fn.map(x => '- ' + x).join('\n')}\n` : ''));
    await ctx.close();
  }
  fs.writeFileSync('perf/result.md', `# ${SITE} ${new Date().toISOString()}\nNote: runner has no GPU (WebGL is software rendered), so absolute WebGL costs are inflated; compare relative.\n\n` + md.join('\n'));
  fs.writeFileSync('perf/result.json', JSON.stringify(json, null, 1));
  await b.close();
})();
