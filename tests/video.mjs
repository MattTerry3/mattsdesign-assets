// Plays the YourArtist showcase video on the live page: normally, on a phone, and with Framer's scripts blocked.
import { chromium } from "playwright";
import fs from "fs";
fs.mkdirSync("results", { recursive: true });
const cases = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  work_network: { viewport: { width: 1440, height: 900 }, block: true },
  reduced_motion: { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
};
const run = async ([name, { block, ...opts }]) => {
  const browser = await chromium.launch({ channel: "chrome" }); // real Chrome: Playwright's Chromium can't decode H.264
  const page = await (await browser.newContext(opts)).newPage();
  const errors = [], out = { name, errors };
  page.on("pageerror", e => errors.push(e.message));
  if (block) await page.route(/framerusercontent\.com/, r => ["image", "media"].includes(r.request().resourceType()) ? r.continue() : r.abort("failed"));
  try {
    await page.goto("https://mattsdesign.com/work/yourartist?t=" + Date.now(), { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(block ? 9000 : 4000);
    const v = page.locator("video:visible").first();
    await v.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    const read = () => v.evaluate(e => ({ src: e.currentSrc || e.src, poster: e.poster, controls: e.controls, muted: e.muted, paused: e.paused, t: e.currentTime, ready: e.readyState, err: e.error?.message, w: e.clientWidth, h: e.clientHeight, vw: e.videoWidth }));
    out.before = await read();
    await page.screenshot({ path: `results/${name}_before.png` });
    out.autoplayed = !out.before.paused; // should be true, except with reduced motion
    await page.waitForTimeout(3000);
    await v.focus();
    await page.keyboard.press("Space"); // pauses it (or starts it with reduced motion)
    await page.waitForTimeout(1500);
    out.after = await read();
    out.caption = await page.getByText("A 27 second silent tour").filter({ visible: true }).count();
    out.label = await v.evaluate(e => e.closest("figure")?.getAttribute("aria-label"));
    out.htmlClass = await page.evaluate(() => document.documentElement.className);
    out.placeholder = await page.getByText("Intro image goes here").filter({ visible: true }).count();
    await page.screenshot({ path: `results/${name}_playing.png` });
    const more = page.locator("#more-work");
    await more.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    out.buttons = await more.locator("a").evaluateAll(as => as.filter(a => a.getClientRects().length).map(a => ({ text: a.innerText, bg: getComputedStyle(a).backgroundColor })));
    await more.screenshot({ path: `results/${name}_buttons.png` });
  } catch (e) { out.failed = e.message; }
  await browser.close();
  return out;
};
const res = await Promise.all(Object.entries(cases).map(run));
fs.writeFileSync("results/video.json", JSON.stringify(res, null, 1));
