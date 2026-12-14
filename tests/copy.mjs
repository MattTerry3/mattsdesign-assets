// Opens the github.io-style copy with mattsdesign.com and framerusercontent.com completely blocked (like Matt's work PC)
import { chromium } from "playwright";
import fs from "fs";
const out = "shots"; fs.mkdirSync(out, { recursive: true });
const BASE = process.env.BASE;
const browser = await chromium.launch();
const report = {};
for (const p of ["/", "/about", "/projects", "/fun-facts", "/contact"].concat((process.env.EXTRA || "").split(",").filter(Boolean))) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { try { Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }) } catch (e) {} });
  const page = await ctx.newPage();
  const log = [], blocked = new Set();
  page.on("pageerror", e => log.push("pageerror " + e.message));
  page.on("console", m => { if (m.type() === "error") log.push("console " + m.text().slice(0, 200)) });
  page.on("response", r => { if (r.status() >= 400) log.push(r.status() + " " + r.url().slice(0, 160)) });
  await page.route(/framerusercontent\.com|mattsdesign\.com/, r => { blocked.add(new URL(r.request().url()).host + " " + r.request().resourceType()); return r.abort("namenotresolved") });
  await page.goto(BASE + p, { waitUntil: "commit" });
  await page.waitForTimeout(9000);
  const name = "copy" + p.replace(/\W+/g, "_");
  await page.screenshot({ path: `${out}/${name}.png` });
  // click through to another page to check in-site navigation
  report[p] = { url: page.url(), cls: await page.evaluate(() => document.documentElement.className), introDone: await page.evaluate(() => !!window.__mtIntroDone), blocked: [...blocked], log: log.slice(0, 25) };
  await ctx.close();
}
// navigation check: click Projects in nav
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.route(/framerusercontent\.com|mattsdesign\.com/, r => r.abort("namenotresolved"));
  await page.goto(BASE + "/", { waitUntil: "load" }); await page.waitForTimeout(5000);
  try { await page.click('a[href*="projects"]', { timeout: 5000 }); } catch (e) { report.navError = e.message }
  await page.waitForTimeout(4000);
  report.afterNav = page.url();
  await page.screenshot({ path: `${out}/copy_nav.png` });
  await ctx.close();
}
fs.writeFileSync(`${out}/copy.json`, JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
await browser.close();
