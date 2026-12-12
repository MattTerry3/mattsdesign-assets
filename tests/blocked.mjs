// Loads mattsdesign.com the way a locked-down work PC might see it, in several scenarios.
import { chromium } from "playwright";
import fs from "fs";
const out = "shots"; fs.mkdirSync(out, { recursive: true });
const pages = (process.env.PAGES || "/").split(",");
const FR = /framerusercontent\.com/, MIR = /assets\.mattsdesign\.com/;
const scen = {
  // framerusercontent scripts/fonts fail (CORS), images ok
  blocked: { route: r => ["image", "media"].includes(r.request().resourceType()) ? r.continue() : r.abort("failed") },
  // same, plus no GPU / WebGL and Windows "animations off"
  nogpu_reduced: { route: r => ["image", "media"].includes(r.request().resourceType()) ? r.continue() : r.abort("failed"), args: ["--disable-gpu", "--disable-webgl", "--disable-3d-apis"], reduced: true },
  // backup copy blocked too
  mirror_blocked: { route: r => ["image", "media"].includes(r.request().resourceType()) ? r.continue() : r.abort("failed"), mirror: r => r.abort("failed") },
  // backup copy reachable but one chunk hangs forever (filter holding the connection)
  mirror_hang: { route: r => ["image", "media"].includes(r.request().resourceType()) ? r.continue() : r.abort("failed"), mirror: r => /shared-lib|toplevel-deps/.test(r.request().url()) ? undefined : r.continue() },
};
for (const [mode, s] of Object.entries(scen)) {
  const browser = await chromium.launch({ args: s.args || [] });
  for (const p of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: s.reduced ? "reduce" : "no-preference" });
    await ctx.addInitScript(() => { try { Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }) } catch (e) {} });
    const page = await ctx.newPage();
    const log = [];
    page.on("console", m => log.push(`[${m.type()}] ${m.text()}`));
    page.on("pageerror", e => log.push(`[pageerror] ${e.message}`));
    page.on("requestfailed", r => log.push(`[failed] ${r.resourceType()} ${r.url().slice(0, 160)} ${r.failure()?.errorText}`));
    await page.route(FR, s.route);
    if (s.mirror) await page.route(MIR, s.mirror);
    const name = `${mode}${p.replace(/\W+/g, "_")}`;
    try { await page.goto("https://mattsdesign.com" + p + "?t=" + Date.now(), { waitUntil: "commit", timeout: 45000 }); } catch (e) { log.push("goto " + e.message); }
    for (const [s2, w] of [[3, 3000], [9, 6000], [20, 11000]]) {
      await page.waitForTimeout(w);
      await page.screenshot({ path: `${out}/${name}_${s2}s.png` }).catch(e => log.push("shot " + e.message));
    }
    const state = await page.evaluate(() => ({
      cls: document.documentElement.className, introDone: !!window.__mtIntroDone,
      mti: [...document.querySelectorAll(".mti")].map(e => e.className),
      htmlOverflow: document.documentElement.style.overflow,
      after: getComputedStyle(document.documentElement, "::after").opacity + "/" + getComputedStyle(document.documentElement, "::after").visibility,
      hiddenTilde: document.querySelectorAll('[data-framer-name*="~"]').length + " tilde, " + [...document.querySelectorAll('[data-framer-name*="~"]')].filter(e => getComputedStyle(e).opacity === "0").length + " invisible",
    })).catch(e => ({ err: e.message }));
    fs.writeFileSync(`${out}/${name}.json`, JSON.stringify({ state, log: log.filter(l => !/framerusercontent/.test(l) && !/ERR_FAILED$|net::ERR_FAILED/.test(l)).slice(0, 40) }, null, 1));
    await ctx.close();
  }
  await browser.close();
}
