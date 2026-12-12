// Loads mattsdesign.com the way Matt's work PC sees it: framerusercontent.com scripts, fonts and data fail (CORS block), images still load.
import { chromium } from "playwright";
import fs from "fs";
const out = "shots"; fs.mkdirSync(out, { recursive: true });
const pages = (process.env.PAGES || "/,/about").split(",");
const browser = await chromium.launch();
for (const mode of ["blocked", "normal"]) {
  for (const p of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => { try { Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }) } catch (e) {} });
    const page = await ctx.newPage();
    const log = [];
    page.on("console", m => log.push(`[${m.type()}] ${m.text()}`));
    page.on("pageerror", e => log.push(`[pageerror] ${e.message}`));
    page.on("requestfailed", r => log.push(`[failed] ${r.resourceType()} ${r.url().slice(0,160)} ${r.failure()?.errorText}`));
    if (mode === "blocked") await page.route(/framerusercontent\.com/, r => {
      const t = r.request().resourceType();
      return ["image", "media"].includes(t) ? r.continue() : r.abort("failed");
    });
    const name = `${mode}${p.replace(/\W+/g, "_")}`;
    try { await page.goto("https://mattsdesign.com" + p + (p.includes("?") ? "&" : "?") + "t=" + Date.now(), { waitUntil: "domcontentloaded", timeout: 45000 }); } catch (e) { log.push("goto " + e.message); }
    for (const s of [3, 9, 16]) {
      await page.waitForTimeout(s === 3 ? 3000 : s === 9 ? 6000 : 7000);
      await page.screenshot({ path: `${out}/${name}_${s}s.png` });
    }
    const state = await page.evaluate(() => ({
      cls: document.documentElement.className,
      mainChildren: document.getElementById("main")?.childElementCount,
      htmlOverflow: document.documentElement.style.overflow, bodyOverflow: document.body.style.overflow,
      after: getComputedStyle(document.documentElement, "::after").opacity + "/" + getComputedStyle(document.documentElement, "::after").visibility + "/" + getComputedStyle(document.documentElement, "::after").content,
      introHost: [...document.querySelectorAll("[data-intro-host]")].map(e => { const cs = getComputedStyle(e); return { op: cs.opacity, vis: cs.visibility, disp: cs.display, pe: cs.pointerEvents, z: cs.zIndex, html: e.outerHTML.slice(0, 300) } }),
      fixedTop: [...document.querySelectorAll("body *")].filter(e => { const cs = getComputedStyle(e); if (cs.position !== "fixed") return false; const r = e.getBoundingClientRect(); return r.width > 1000 && r.height > 700 && cs.visibility !== "hidden" && cs.opacity !== "0" && cs.display !== "none" }).map(e => ({ tag: e.tagName, name: e.getAttribute("data-framer-name"), cls: e.className?.toString().slice(0, 80), z: getComputedStyle(e).zIndex, bg: getComputedStyle(e).backgroundColor, bf: getComputedStyle(e).backdropFilter, op: getComputedStyle(e).opacity })),
      scripts: [...document.scripts].map(s => s.src).filter(Boolean),
    }));
    fs.writeFileSync(`${out}/${name}.json`, JSON.stringify({ state, log }, null, 1));
    await ctx.close();
  }
}
await browser.close();
