import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Midnight glass timeline (draft). Years down the left, a glass experience card per
// year with a chevron that folds its work away, work rows filled with each
// project's colour, personal projects as tall coloured strips. Sections blur in as
// they scroll into view. On phones a tap opens a project sheet with Previous/Next.

const IC = {
    sword: "M216,32H152a8,8,0,0,0-6.34,3.12l-64,83.21L72,108.69a16,16,0,0,0-22.64,0l-12.69,12.7a16,16,0,0,0,0,22.63l20,20-28,28a16,16,0,0,0,0,22.630l12.69,12.68a16,16,0,0,0,22.62,0l28-28,20,20a16,16,0,0,0,22.64,0l12.69-12.7a16,16,0,0,0,0-22.63l-9.64-9.64,83.21-64A8,8,0,0,0,224,104V40A8,8,0,0,0,216,32ZM52.69,216,40,203.32l28-28L80.68,188Zm70.61-8L48,132.71,60.7,120,136,195.31ZM208,100.06l-81.74,62.88L115.320,152l50.34-50.34a8,8,0,0,0-11.32-11.31L104,140.68,93.07,129.74,155.94,48H208Z",
    music: "M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z",
    flag: "M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.160,49.87-9.75,76.45,3.41,28.49,14.09,60.77,30.06,96.79-1.13a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM216,71.6v40.65c-14,11.06-27,13.22-40,10.88V79.34A60.050,60.050,0,0,0,216,71.6Zm-56,3.76v43c-6.66-2.67-13.43-6-20.45-9.48-8.82-4.37-18-8.91-27.55-12.18v-43c6.66,2.66,13.43,6,20.45,9.48C141.27,67.55,150.46,72.09,160,75.36ZM96,48.91V92.69a60.06,60.06,0,0,0-40,7.75V59.78C70,48.72,83,46.57,96,48.91ZM86.58,152A60.06,60.06,0,0,0,56,160.43V119.78c14-11.06,27-13.22,40-10.88v43.8A65.61,65.61,0,0,0,86.58,152ZM112,156.67v-43c6.66,2.66,13.43,6,20.45,9.48,8.82,4.37,18,8.9,27.55,12.17v43c-6.66-2.67-13.43-6-20.45-9.48C130.73,164.47,121.54,159.94,112,156.67Zm64,26.45v-43.8a65.61,65.61,0,0,0,9.42.72A60.11,60.11,0,0,0,216,131.57v40.68C202,183.31,189,185.46,176,183.12Z",
    down: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z",
    x: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
    left: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z",
    right: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z",
}
function Icon(p: { d: string; size?: number }) {
    const s = p.size || 20
    return (
        <svg width={s} height={s} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">
            <path d={p.d} />
        </svg>
    )
}

type Item = { id: string; n: string; cat: string; t: string; d: string; c: string; ink: string; dev: string; href: string; tags: string; icon?: string; y?: string }

const WORK: Item[] = [
    { id: "pay", n: "02", cat: "Corporate UX", t: "Payments redesign", d: "I combined complaint data and A/B testing with user research to find where payments went wrong.", c: "#C8640C", ink: "#FFFFFF", dev: "pay", href: "/work/online-payments-redesign", tags: "2026 / Corporate UX / Research / A/B testing" },
    { id: "int", n: "05", cat: "Onboarding", t: "Internal platform design", d: "An onboarding platform for front and back office teams.", c: "#1F4FA0", ink: "#FFFFFF", dev: "onb", href: "/work/internal-platform-design", tags: "2026 / Onboarding / Service design" },
    { id: "art", n: "06", cat: "Article", t: "The future of prototyping?", d: "How does AI change the way designers prototype and test ideas?", c: "#C9B8F5", ink: "#0B132B", dev: "art", href: "/work/the-future-of-prototyping", tags: "2026 / Article / AI / Prototyping" },
    { id: "mob", n: "01", cat: "Corporate UX", t: "Mobile payment approvals", d: "Business clients found approving payments on the web slow and confusing.", c: "#5BC0DE", ink: "#0B132B", dev: "mob", href: "/work/payment-approvals-app", tags: "2025 / Corporate UX / Mobile / Usability testing" },
]
const OWN: Item[] = [
    { id: "mf", n: "", cat: "Personal", t: "Mythical fighter", d: "A mythical fighter game I designed and built on Roblox.", c: "#2E8B57", ink: "#FFFFFF", dev: "", icon: "", y: "2026", href: "/work/mythical-fighter", tags: "2026 / Game design / Roblox" },
    { id: "pp", n: "", cat: "Personal", t: "Personal project", d: "An app for musicians to connect with their fans.", c: "#7C3AED", ink: "#FFFFFF", dev: "", icon: "", y: "2025", href: "/work/research-first-delivery", tags: "2025 / Product design / Music" },
    { id: "rk", n: "", cat: "Personal", t: "RK racing", d: "An immersive go-kart racing experience on Roblox.", c: "#1F6B3A", ink: "#FFFFFF", dev: "", icon: "", y: "2024", href: "/work/rk-racing", tags: "2024 / Game design / Roblox" },
]
const YEARS = [
    { y: "2026", role: "UX/ Product designer", kind: "Employed", text: "I lead end to end UX across mobile and web for complex payment, approval, transfer and account journeys.", chips: ["Research", "Journey design", "Design systems"], work: ["pay", "int", "art"] },
    { y: "2025", role: "UX/ Product designer", kind: "Employed", text: "I helped set up the first in-house corporate design team and ran the division's first client interviews.", chips: ["Client interviews", "Usability testing"], work: ["mob"] },
    { y: "2024", role: "Assistant UX", kind: "Employed/ freelance", text: "I designed credit card onboarding journeys in an agile squad, from discovery to high fidelity prototypes, and planned usability and A/B tests.", chips: ["A/B testing", "WCAG 2.2", "Agile"], work: [] as string[] },
    { y: "2023", role: "Customer facing", kind: "Bank branches", text: "Three and a half years as the voice of the customer. It's where I learned what really goes wrong for people, and it still shapes how I design.", chips: [] as string[], work: [] as string[], soon: false },
    { y: "2022", role: "BA (Hons) Music Business and Production, 2:1", kind: "University of Kent, Scholar", text: "Music Business at Belmont University, Nashville, USA. Dean's List, 3.87 GPA.", chips: ["Accessibility Champion (DAC)", "Lean Six Sigma Yellow Belt", "NN/g: AI and the Human Mind"], work: [] as string[], soon: false },
]
const ALL = WORK.concat(OWN)

function Pic(p: { img?: any; big?: boolean }) {
    const im = p.img
    if (!im || !im.src) return null
    return <img className="mtl-img" src={im.src} srcSet={im.srcSet} alt={im.alt || ""} loading="lazy" decoding="async" />
}
function Bars(p: { w?: string }) {
    return <i className="mtl-bar" style={{ width: p.w || "100%" }} />
}
function Device(p: { k: string; big?: boolean }) {
    const k = p.k
    if (k === "pay" || k === "onb") {
        return (
            <div className="mtl-lap">
                <div className="mtl-scr">
                    <div className="mtl-ui">
                        <div className="mtl-side"><i /><i /><i /><i /></div>
                        <div style={{ flex: 1 }}>
                            <b>{k === "pay" ? "Make a payment" : "Onboarding"}</b>
                            {k === "onb" ? (
                                <div className="mtl-steps"><span /><em /><span /><em className="o" /><span className="o" /></div>
                            ) : null}
                            <Bars /><Bars w="70%" /><Bars w="85%" />
                            {k === "pay" ? <div style={{ textAlign: "right", marginTop: 6 }}><span className="mtl-btn">Pay</span></div> : null}
                        </div>
                    </div>
                </div>
                <div className="mtl-base" />
            </div>
        )
    }
    if (k === "art") {
        return (
            <div className="mtl-art">
                <div className="mtl-win"><span className="dots">&#9679;&#9679;&#9679;</span>&#9654;</div>
                <span className="arr">&#8594;</span>
                <div className="mtl-win"><span className="dots">&#9679;&#9679;&#9679;</span>&#9993;</div>
            </div>
        )
    }
    if (k === "mob") {
        return (
            <div className="mtl-phones">
                <div className="mtl-ph" style={{ transform: "rotate(-6deg)" }}><div className="mtl-ui v"><b>Approve payment?</b><Bars /><Bars w="60%" /><span className="mtl-btn">Approve</span></div></div>
                <div className="mtl-ph" style={{ transform: "rotate(5deg)" }}><div className="mtl-ui v"><b>Payment approved</b><Bars /><Bars w="60%" /><span className="mtl-btn g">Done</span></div></div>
            </div>
        )
    }
    return null
}

const CSS = [
    ".mtl{--ease:cubic-bezier(.16,1,.3,1);width:100%;color:#FBF3E8;font-family:'Mona Sans',sans-serif;position:relative;overflow-x:clip}",
    ".mtl *{box-sizing:border-box}",
    ".mtl a{color:inherit;text-decoration:none}",
    ".mtl-anton{font-family:'Anton','Anton Placeholder',sans-serif;text-transform:uppercase;line-height:.95;letter-spacing:.005em;font-weight:400}",
    ".mtl-eb{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.85}",
    ".mtl-grid{display:grid;grid-template-columns:72px minmax(240px,.8fr) minmax(0,1.6fr) minmax(250px,.62fr);column-gap:16px}",
    ".mtl-head{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.65;padding:0 4px 14px}",
    ".mtl-body{grid-column:1/5;display:flex;flex-direction:column;gap:18px}",
    ".mtl-year{display:grid;grid-template-columns:72px minmax(240px,.8fr) minmax(0,1.6fr) minmax(250px,.62fr);column-gap:16px;position:relative;padding-top:26px}",
    ".mtl-year:before{content:'';position:absolute;left:58px;right:0;top:0;height:1px;background:rgba(251,243,232,.2);z-index:0}",
    ".mtl-year:after{content:'';position:absolute;left:-60px;width:52px;top:0;height:1px;background:rgba(251,243,232,.2)}",
    ".mtl-y{position:absolute;left:0;top:-9px;max-width:56px;font-size:12px;font-weight:600;letter-spacing:.1em;font-variant-numeric:tabular-nums;opacity:.75;line-height:18px}",
    ".mtl-rail{position:relative;grid-column:3}",
    ".mtl-year>.mtl-exp{grid-column:2}",
    ".mtl-rail:before{content:'';position:absolute;left:6px;top:6px;bottom:6px;width:1px;background:rgba(251,243,232,.22)}",
    ".mtl-mk{position:absolute;left:0;margin-top:58px;width:13px;height:13px;color:rgba(251,243,232,.6);background:transparent}",
    ".mtl-mk svg{display:block}",
    /* glass */
    ".mtl-glass{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.025));-webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 24px 60px -26px rgba(0,0,0,.65)}",
    ".mtl-rim:after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.2px;pointer-events:none;background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(255,255,255,.16) 30%,rgba(255,255,255,.04) 58%,rgba(255,255,255,.4));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}",
    ".mtl-fill{position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 42%),color-mix(in srgb,var(--c) 94%,transparent);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -24px 40px -24px rgba(0,0,0,.28),0 22px 50px -24px color-mix(in srgb,var(--c) 70%,#000);color:var(--ink)}",
    ".mtl-sheen{position:absolute;top:-40%;bottom:-40%;left:-30%;width:24%;transform:translateX(-120%) rotate(18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);pointer-events:none}",
    /* experience card */
    ".mtl-exp{position:sticky;top:120px;padding:6px 0 18px;min-height:0;align-self:start;display:flex;flex-direction:column;gap:6px}",
    ".mtl-exp b{font-size:21px;font-weight:650;line-height:1.2;padding-right:44px}",
    ".mtl-exp span{font-size:15px;opacity:.7}",
    ".mtl-chev{position:absolute;top:0;right:0;width:38px;height:38px;border-radius:50%;border:0;color:#FBF3E8;display:grid;place-items:center;cursor:pointer;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);transition:transform .6s var(--ease),background .3s}",
    ".mtl-chev:hover{background:rgba(255,255,255,.16)}",
    ".mtl-chev:focus-visible,.mtl-row:focus-visible,.mtl-strip:focus-visible,.mtl-m button:focus-visible,.mtl-m a:focus-visible{outline:3px solid #5BC0DE;outline-offset:3px}",
    ".mtl-shut .mtl-chev{transform:rotate(-90deg)}",
    /* collapsible work */
    ".mtl-fold{display:grid;grid-template-rows:1fr;transition:grid-template-rows .7s var(--ease),opacity .5s}",
    ".mtl-fold>div{overflow:hidden;min-height:0;display:flex;flex-direction:column;gap:12px;padding:0 0 26px 26px;margin-bottom:-26px}",
    ".mtl-shut .mtl-fold{grid-template-rows:0fr;opacity:.0}",
    ".mtl-sum{margin-left:26px;display:none;border-radius:20px;padding:16px 22px;font-size:14px;opacity:.75}",
    ".mtl-shut .mtl-sum{display:block}",
    /* rows */
    ".mtl-cv{display:grid;grid-template-rows:1fr;transition:grid-template-rows .7s var(--ease),opacity .5s}",
    ".mtl-cv>div{overflow:hidden;min-height:0}",
    ".mtl-shut .mtl-cv{grid-template-rows:0fr;opacity:0}",
    ".mtl-cv p{margin:12px 0 0;font-size:14px;line-height:1.5;opacity:.82}",
    ".mtl-cv ul{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}",
    ".mtl-cv li{font-size:12px;font-weight:600;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.22)}",
    /* rest = tinted glass, hover/focus = full solid colour */
    ".mtl-fill{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.02) 50%),color-mix(in srgb,var(--c) 34%,rgba(11,19,43,.3));color:#FBF3E8;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 22px 50px -26px rgba(0,0,0,.6);transition:background .55s var(--ease),color .4s,box-shadow .55s,height .7s var(--ease),transform .6s var(--ease),filter .4s}",
    ".mtl-fill:before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 42%),var(--c);opacity:0;transition:opacity .55s var(--ease);pointer-events:none}",
    ".mtl-fill>*{position:relative;z-index:1}",
    ".mtl-fill>.mtl-sheen{position:absolute;z-index:2}",
    ".mtl-row .dev,.mtl-strip .ic{position:absolute}",
    "@media (hover:hover){.mtl-fill:hover,.mtl-fill:focus-visible{color:var(--ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 26px 60px -22px color-mix(in srgb,var(--c) 75%,#000)}.mtl-fill:hover:before,.mtl-fill:focus-visible:before{opacity:1}}",
    ".mtl-m .img.mtl-fill:before{opacity:1}",
    ".mtl-m .img.mtl-fill{color:var(--ink)}",
    ".mtl-row .mtl-eb{color:color-mix(in srgb,var(--c) 55%,#FBF3E8)}",
    "@media (hover:hover){.mtl-row:hover .mtl-eb,.mtl-row:focus-visible .mtl-eb{color:inherit}}",
    ".mtl-row{display:block;cursor:pointer;border-radius:24px;padding:20px 24px;height:172px;transition:filter .4s,transform .6s var(--ease)}",
    ".mtl-row .txt{position:relative;z-index:2;max-width:56%}",
    ".mtl-row .mtl-anton{font-size:32px;margin:8px 0 8px}",
    ".mtl-row p{margin:0;font-size:13px;line-height:1.4;opacity:.9;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".mtl-row .dev{position:absolute;right:22px;top:20px;width:38%;max-width:230px;transform-origin:right top;transition:transform .8s var(--ease)}",
    ".mtl-row .go{position:absolute;left:24px;bottom:20px;font-size:13px;font-weight:650;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .6s var(--ease)}",
    "@media (hover:hover){.mtl-row:hover .dev,.mtl-row:focus-visible .dev{transform:translateY(-4px)}.mtl-row:hover .go,.mtl-row:focus-visible .go{opacity:1;transform:none}.mtl-row:hover .mtl-sheen,.mtl-strip:hover .mtl-sheen{animation:mtlsw 1s var(--ease)}.mtl-dim .mtl-row:not(:hover),.mtl-dim .mtl-strip:not(:hover){filter:saturate(.8) brightness(.78)}}",
    ".mtl-row .mtl-anton{transition:font-size .6s var(--ease)}",
    "@keyframes mtlsw{to{transform:translateX(620%) rotate(18deg)}}",
    ".mtl-soon{border-radius:20px;padding:18px 24px;font-size:14px;opacity:.8}",
    /* strips */
    ".mtl-own{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-self:stretch}",
    ".mtl-ownc{grid-column:4;min-height:240px}",
    ".mtl-img{display:block;width:100%;height:100%;object-fit:cover;border-radius:14px}",
    ".mtl-row .dev{aspect-ratio:16/10;border-radius:14px;overflow:hidden;box-shadow:0 14px 30px -14px rgba(0,0,0,.6)}",
    ".mtl-strip .ic{top:12px;left:10px;right:10px;height:38%;border-radius:12px;overflow:hidden}",
    ".mtl-m .img .mtl-img{border-radius:0}",
    ".mtl-strip{cursor:pointer;border-radius:22px;padding:18px 14px;display:flex;flex-direction:column;justify-content:flex-end;transition:transform .6s var(--ease),filter .4s}",
    ".mtl-strip .ic{position:absolute;top:24px;left:0;right:0;display:grid;place-items:center;opacity:.95}",
    ".mtl-strip .mtl-anton{font-size:30px;position:relative;z-index:2;writing-mode:vertical-rl;transform:rotate(180deg);align-self:flex-start;line-height:1;white-space:nowrap}",
    ".mtl-strip small{font-size:12px;font-weight:600;letter-spacing:.1em;opacity:.8;margin-top:8px}",
    "@media (hover:hover){.mtl-strip:hover{transform:translateY(-6px)}}",
    /* plain rows (11 Dec 14:30): no cards, no glass. Hairline rows like the Experience column; hover = a solid square of the project colour */
    ".mtl-row.mtl-fill,.mtl-strip.mtl-fill{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;border-radius:0;color:#FBF3E8;transition:color .3s ease}",
    ".mtl-row.mtl-fill:before,.mtl-strip.mtl-fill:before{background:var(--c);border-radius:0;transition:opacity .3s ease}",
    ".mtl-row.mtl-rim:after,.mtl-strip.mtl-rim:after,.mtl-row .mtl-sheen,.mtl-strip .mtl-sheen{display:none}",
    "@media (hover:hover){.mtl-row.mtl-fill:hover,.mtl-row.mtl-fill:focus-visible,.mtl-strip.mtl-fill:hover,.mtl-strip.mtl-fill:focus-visible{color:var(--ink);box-shadow:none;transform:none}.mtl-dim .mtl-row:not(:hover),.mtl-dim .mtl-strip:not(:hover){filter:none}.mtl:has(.mtl-row:hover,.mtl-strip:hover) :is(.mtl-row,.mtl-strip):not(:hover){opacity:.5}}",
    ".mtl-row,.mtl-strip{transition:opacity .45s var(--ease),color .3s ease}",
    ".mtl-fold>div{gap:0}",
    ".mtl-row{height:auto;min-height:136px;padding:24px 24px 26px;border-top:1px solid rgba(251,243,232,.16)}",
    ".mtl-fold>div>div:last-child .mtl-row{border-bottom:1px solid rgba(251,243,232,.16)}",
    ".mtl-row .txt{max-width:82%}",
    ".mtl-row .mtl-anton{font-size:30px;margin:8px 0 8px}",
    ".mtl-mk{margin-top:30px}",
    ".mtl-strip{display:block;padding:0;border:1px solid rgba(251,243,232,.16)}",
    ".mtl-strip .lab{position:sticky;top:120px;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:18px 14px}",
    ".mtl-strip .lab .ic{position:relative;top:auto;left:auto;right:auto;width:100%;height:auto;aspect-ratio:1;border-radius:0;display:block}",
    ".mtl-strip .lab .ic .mtl-img{border-radius:0}",
    ".mtl-strip .mtl-anton{align-self:flex-start}",
    ".mtl-strip small{margin-top:0}",
    ".mtl-soon,.mtl-sum{background:none;border-radius:0;border-top:1px solid rgba(251,243,232,.16);border-bottom:1px solid rgba(251,243,232,.16);padding:22px 24px;opacity:.7}",
    /* hover preview that follows the cursor: project image (or its colour) + subtext */
    ".mtl-peek{--ease:cubic-bezier(.16,1,.3,1);position:fixed;left:0;top:0;z-index:9990;width:360px;pointer-events:none;opacity:0;transition:opacity .22s ease;color:#FBF3E8;font-family:'Mona Sans',sans-serif;will-change:transform,opacity}",
    ".mtl-peek *{box-sizing:border-box}",
    ".mtl-peek.on{opacity:1}",
    ".mtl-peek .pk-in{transform:scale(.96) translateY(10px);transition:transform .5s var(--ease);box-shadow:0 34px 70px -24px rgba(0,0,0,.75)}",
    ".mtl-peek.on .pk-in{transform:none}",
    ".mtl-peek .pk-img{aspect-ratio:16/10;display:grid;place-items:center;overflow:hidden;color:var(--ink)}",
    ".mtl-peek .pk-img .mtl-img{border-radius:0}",
    ".mtl-peek .pk-img .dev{width:64%}",
    ".mtl-peek .pk-img .mtl-anton{font-size:56px;padding:24px;text-align:center}",
    ".mtl-peek .pk-txt{background:#0B132B;padding:16px 20px 18px;border:1px solid rgba(251,243,232,.16);border-top:0}",
    ".mtl-peek .pk-tags{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;line-height:1.5}",
    ".mtl-peek p{margin:0;font-size:14px;line-height:1.45;opacity:.75}",
    ".mtl-tag{position:fixed;left:0;top:0;z-index:9991;pointer-events:none;will-change:transform}",
    ".mtl-tag span{display:block;font-family:'Mona Sans',sans-serif;font-size:13px;font-weight:650;color:#0B132B;background:#5BC0DE;padding:8px 14px;border-radius:999px;box-shadow:0 10px 26px -8px rgba(91,192,222,.55),inset 0 1px 0 rgba(255,255,255,.5);opacity:0;transform:scale(.6);transform-origin:0 0;transition:opacity .2s ease,transform .35s cubic-bezier(.16,1,.3,1)}",
    ".mtl-tag.on span{opacity:1;transform:none}",
    "@media (hover:none),(pointer:coarse){.mtl-peek,.mtl-tag{display:none}}",
    /* device art */
    ".mtl-lap .mtl-scr{background:#0f1730;border-radius:9px 9px 0 0;padding:6px;box-shadow:0 0 0 1.5px #2a3355;aspect-ratio:16/10}",
    ".mtl-ui{background:#F5F6FA;border-radius:4px;height:100%;padding:8px;color:#0B132B;display:flex;gap:7px;font-size:8px}",
    ".mtl-ui b{font-size:9px;font-weight:700;display:block;margin-bottom:3px}",
    ".mtl-ui.v{flex-direction:column;gap:2px;border-radius:12px;padding:10px 7px}",
    ".mtl-lap .mtl-base{height:8px;margin:0 -9%;background:linear-gradient(#cfd3de,#8d93a6);border-radius:0 0 10px 10px}",
    ".mtl-side{width:22%;background:#1C2541;border-radius:3px;padding:5px}",
    ".mtl-side i{display:block;height:4px;border-radius:2px;background:#5BC0DE;opacity:.6;margin:4px 0}",
    ".mtl-bar{display:block;height:5px;border-radius:3px;background:#d8dcea;margin:4px 0}",
    ".mtl-btn{display:inline-block;border-radius:5px;background:#1C2541;color:#fff;font-size:7px;font-weight:600;padding:4px 8px;margin-top:auto;align-self:center}",
    ".mtl-btn.g{background:#2E8B57}",
    ".mtl-steps{display:flex;align-items:center;gap:3px;margin:4px 0}",
    ".mtl-steps span{width:8px;height:8px;border-radius:50%;background:#1F4FA0}.mtl-steps em{flex:1;height:2px;background:#1F4FA0}.mtl-steps .o{background:#d8dcea}",
    ".mtl-art{display:flex;align-items:center;gap:8px;color:#0B132B}",
    ".mtl-win{flex:1;aspect-ratio:4/3;border:2px solid #0B132B;border-radius:8px;background:#F5F6FA;display:grid;place-items:center;font-size:20px;position:relative}",
    ".mtl-win .dots{position:absolute;top:3px;left:6px;font-size:5px;letter-spacing:2px}",
    ".mtl-art .arr{font-size:18px;font-weight:700}",
    ".mtl-phones{display:flex;gap:10px;justify-content:flex-end;align-items:flex-end}",
    ".mtl-ph{width:42%;aspect-ratio:9/17;background:#0f1730;border-radius:16px;padding:4px;box-shadow:0 0 0 1.5px #2a3355,0 14px 30px -10px rgba(0,0,0,.5)}",
    /* reveal (Pascal-style: fade, rise and un-blur, staggered) */
    ".mtl-anim [data-rv]{opacity:0;filter:blur(8px);transform:translateY(34px);transition:opacity .8s ease,filter .9s ease,transform 1.1s var(--ease),height .7s var(--ease)}",
    ".mtl-anim [data-rv].in{opacity:1;filter:none;transform:none}",
    /* mid widths (tablet / small laptop): three columns, personal projects move below as a row */
    ".mtl.md .mtl-grid,.mtl.md .mtl-year{grid-template-columns:56px minmax(200px,.85fr) minmax(0,1.5fr)}",
    ".mtl.md .mtl-heads>div:last-child{display:none}",
    ".mtl.md .mtl-body{grid-column:1/4}",
    ".mtl.md .mtl-ownc{display:none}",
    ".mtl.md .mtl-ownhead{display:block;padding:40px 4px 14px}",
    ".mtl.md .mtl-own{min-height:300px}",
    ".mtl.md .mtl-strip .lab{position:relative;top:auto}",
    ".mtl.md .mtl-exp b{padding-right:48px}",
    ".mtl-row .mtl-anton{font-size:clamp(24px,2.3vw,30px);overflow-wrap:break-word}",
    ".mtl-row .txt{max-width:min(82%,560px)}",
    ".mtl.md .mtl-row .txt,.mtl.ph .mtl-row .txt{max-width:100%}",
    /* phone */
    ".mtl.ph .mtl-grid,.mtl.ph .mtl-year{display:block}",
    ".mtl.ph .mtl-heads{display:none}",
    ".mtl.ph .mtl-ownc{display:none}",
    ".mtl.ph .mtl-year{padding-top:14px;margin-bottom:22px}",
    ".mtl.ph .mtl-year:before{right:0}",
    ".mtl.ph .mtl-y{position:static;margin-bottom:10px}",
    ".mtl.ph .mtl-year:before{left:56px}",
    ".mtl.ph .mtl-year{padding-top:0;margin-top:8px}",
    ".mtl.ph .mtl-y{transform:translateY(-9px);margin-bottom:2px;display:inline-block}",
    ".mtl.ph .mtl-exp{min-height:0;margin-bottom:12px;position:relative;top:auto}",
    ".mtl.ph .mtl-strip .lab{position:relative;top:auto}",
    ".mtl.ph .mtl-row{height:auto;min-height:150px}",
    ".mtl.ph .mtl-row{padding:20px 18px}",
    ".mtl.ph .mtl-row .txt{max-width:62%}",
    ".mtl.ph .mtl-row .mtl-anton{font-size:28px}",
    ".mtl.ph .mtl-row p{-webkit-line-clamp:2;font-size:12.5px}",
    ".mtl.ph .mtl-row .dev{width:36%;max-width:210px;right:14px;top:auto;bottom:18px;transform-origin:right bottom}",
    ".mtl.ph .mtl-own{min-height:280px;margin-top:10px}",
    ".mtl.ph .mtl-strip .mtl-anton{font-size:22px}",
    ".mtl.ph .mtl-strip .ic svg{width:44px;height:44px}",
    ".mtl-ownhead{display:none}",
    ".mtl.ph .mtl-ownhead{display:block;padding:8px 4px 4px}",
    /* modal */
    ".mtl-scrim{position:fixed;inset:0;z-index:9998;background:rgba(11,19,43,.5);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;transition:opacity .45s}",
    ".mtl-scrim.open{opacity:1}",
    ".mtl-m{position:fixed;left:14px;right:14px;top:50%;z-index:9999;color:#FBF3E8;font-family:'Mona Sans',sans-serif;opacity:0;transform:translateY(calc(-50% + 40px)) scale(.94);transition:opacity .45s,transform .65s cubic-bezier(.16,1,.3,1);max-width:520px;margin:0 auto}",
    ".mtl-m.open{opacity:1;transform:translateY(-50%)}",
    ".mtl-m *{box-sizing:border-box}",
    ".mtl-m .img{height:min(32vh,250px);border-radius:26px 26px 0 0;display:grid;place-items:center;overflow:hidden}",
    ".mtl-m .img .dev{width:62%}",
    ".mtl-m .img svg{width:110px;height:110px}",
    ".mtl-m .panel{border-radius:0 0 26px 26px;padding:20px 20px 22px;background:linear-gradient(180deg,rgba(28,37,65,.82),rgba(11,19,43,.9))}",
    ".mtl-m .meta{font-size:12px;line-height:1.6;font-weight:600;letter-spacing:.08em;text-transform:uppercase;opacity:.75;padding-right:48px}",
    ".mtl-m .close{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;color:#FBF3E8;display:grid;place-items:center;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);cursor:pointer}",
    ".mtl-m .mtl-anton{font-size:38px;margin:10px 0 8px}",
    ".mtl-m p{margin:0;font-size:15px;line-height:1.45;opacity:.9}",
    ".mtl-m .view{display:block;margin-top:18px;text-align:center;background:#5BC0DE;color:#0B132B;font-weight:700;font-size:15px;padding:16px;border-radius:999px;text-decoration:none;box-shadow:0 10px 30px -8px rgba(91,192,222,.6),inset 0 1px 0 rgba(255,255,255,.6)}",
    ".mtl-m .nav2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}",
    ".mtl-m .nav2 button{border-radius:999px;padding:15px 18px;font:inherit;font-size:14px;font-weight:600;color:#FBF3E8;display:flex;align-items:center;gap:8px;border:0;cursor:pointer}",
    ".mtl-m .nav2 button:last-child{justify-content:flex-end}",
    ".mtl-m .swap{transition:opacity .25s,transform .45s cubic-bezier(.16,1,.3,1)}",
    ".mtl-m .swap.out{opacity:0;transform:translateX(-24px)}",
    "@media (prefers-reduced-motion: reduce){.mtl *,.mtl-m,.mtl-m *,.mtl-scrim{transition:none!important;animation:none!important}}",
].join("\n")

function Row(p: { w: Item; onOpen: (id: string) => void; phone: boolean; peek: (id: string | null, el?: HTMLElement, focus?: boolean) => void }) {
    const w = p.w
    const Tag: any = p.phone ? "div" : "a"
    return (
        <Tag
            className="mtl-row mtl-fill mtl-rim"
            data-rv=""
            {...(p.phone ? { role: "button", tabIndex: 0, "aria-haspopup": "dialog", onClick: () => p.onOpen(w.id), onKeyDown: (e: any) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); p.onOpen(w.id) } } } : { href: w.href })}
            style={{ ["--c" as any]: w.c, ["--ink" as any]: w.ink }}
            onMouseEnter={(e: any) => p.peek(w.id, e.currentTarget)}
            onMouseLeave={() => p.peek(null)}
            onFocus={(e: any) => p.peek(w.id, e.currentTarget, true)}
            onBlur={() => p.peek(null)}
        >
            <div className="txt">
                <div className="mtl-eb">{w.n} &#8212; {w.cat}</div>
                <div className="mtl-anton">{w.t}</div>
                <p>{w.d}</p>
            </div>
        </Tag>
    )
}

export default function MidnightTimeline(props) {
    const ref = useRef<HTMLDivElement>(null)
    const [phone, setPhone] = useState(false)
    const [mid, setMid] = useState(false)
    const [shut, setShut] = useState<Record<string, boolean>>({})
    const [dim, setDim] = useState(false)
    const [open, setOpen] = useState(-1)
    const [shown, setShown] = useState(false)
    const [swap, setSwap] = useState(false)
    const closeRef = useRef<HTMLButtonElement>(null)
    const lastFocus = useRef<HTMLElement | null>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    // hover preview (desktop mouse only)
    const [fine, setFine] = useState(false)
    const [pk, setPk] = useState<{ id: string; on: boolean; panel?: boolean }>({ id: "", on: false })
    const pkRef = useRef<HTMLDivElement>(null)
    const tagRef = useRef<HTMLDivElement>(null)
    const hov = useRef<HTMLElement | null>(null)
    const [wide, setWide] = useState(false)
    const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, w: 360, raf: 0, snap: true, cx: -200, cy: -200, lx: -200, ly: -200, on: false })
    useEffect(() => {
        if (isCanvas || typeof window === "undefined" || !window.matchMedia) return
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
        const set = () => setFine(mq.matches)
        set()
        mq.addEventListener ? mq.addEventListener("change", set) : mq.addListener(set)
        return () => (mq.removeEventListener ? mq.removeEventListener("change", set) : mq.removeListener(set))
    }, [])
    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const set = () => setWide(window.innerWidth >= 1100)
        set()
        window.addEventListener("resize", set)
        return () => window.removeEventListener("resize", set)
    }, [])
    // Pascal-style: the preview sits pinned over the left column, level with the hovered row,
    // and glides between rows. A small "View case" label follows the cursor.
    function frame() {
        const p = pos.current
        let moving = false
        const el = pkRef.current
        if (el) {
            if (p.snap) { p.x = p.tx; p.y = p.ty; p.snap = false }
            else { p.x += (p.tx - p.x) * 0.16; p.y += (p.ty - p.y) * 0.16 }
            el.style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0)"
            if (Math.abs(p.tx - p.x) > 0.4 || Math.abs(p.ty - p.y) > 0.4) moving = true
        }
        const t = tagRef.current
        if (t) {
            p.lx += (p.cx - p.lx) * 0.35
            p.ly += (p.cy - p.ly) * 0.35
            t.style.transform = "translate3d(" + (p.lx + 16).toFixed(1) + "px," + (p.ly + 18).toFixed(1) + "px,0)"
            if (Math.abs(p.cx - p.lx) > 0.3 || Math.abs(p.cy - p.ly) > 0.3) moving = true
        }
        p.raf = moving ? requestAnimationFrame(frame) : 0
    }
    function kick() {
        if (!pos.current.raf) pos.current.raf = requestAnimationFrame(frame)
    }
    function target() {
        const p = pos.current
        const row = hov.current
        const root = ref.current
        const el = pkRef.current
        if (!row || !root || !el) return
        const yr = row.closest(".mtl-year") as HTMLElement | null
        const rail = root.querySelector(".mtl-rail") as HTMLElement | null
        if (!yr || !rail) return
        const left = yr.getBoundingClientRect().left + 72 + 4
        const right = rail.getBoundingClientRect().left - 18
        const w = Math.max(300, right - left)
        if (Math.abs(w - p.w) > 1) { p.w = w; el.style.width = w + "px" }
        const h = el.offsetHeight || w * 0.8
        const r = row.getBoundingClientRect()
        const vt = Math.max(r.top, 96)
        const vb = Math.min(r.bottom, window.innerHeight)
        let ty = (vt + vb) / 2 - h / 2
        ty = Math.min(Math.max(ty, 100), window.innerHeight - h - 16)
        p.tx = left
        p.ty = ty
        kick()
    }
    useEffect(() => {
        if (!fine || phone) return
        const mv = (e: PointerEvent) => {
            pos.current.cx = e.clientX
            pos.current.cy = e.clientY
            kick()
        }
        const sc = () => { if (pos.current.on) target() }
        window.addEventListener("pointermove", mv, { passive: true })
        window.addEventListener("scroll", sc, { passive: true })
        window.addEventListener("resize", sc)
        return () => {
            window.removeEventListener("pointermove", mv)
            window.removeEventListener("scroll", sc)
            window.removeEventListener("resize", sc)
            cancelAnimationFrame(pos.current.raf)
            pos.current.raf = 0
        }
    }, [fine, phone, wide])
    function peek(id: string | null, el?: HTMLElement, focus?: boolean) {
        if (!fine || phone) return
        const p = pos.current
        if (id && el) {
            if (!p.on) p.snap = true
            p.on = true
            hov.current = el
            if (focus) {
                const r = el.getBoundingClientRect()
                p.cx = p.lx = r.left + r.width * 0.5
                p.cy = p.ly = r.top + r.height * 0.5
            }
            setPk({ id, on: true, panel: WORK.some((w) => w.id === id) })
            requestAnimationFrame(target)
        } else {
            p.on = false
            setPk((s) => ({ id: s.id, on: false, panel: s.panel }))
        }
    }

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const fit = () => {
            const w = el.clientWidth
            setPhone(w < 760)
            setMid(w >= 760 && w < 1060)
        }
        const ro = new ResizeObserver(fit)
        ro.observe(el)
        fit()
        return () => ro.disconnect()
    }, [])

    useEffect(() => {
        const el = ref.current
        if (!el || isCanvas) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        if (!("IntersectionObserver" in window)) return
        el.classList.add("mtl-anim")
        let queue: Element[] = []
        let timer: any = 0
        const flush = () => {
            queue.forEach((n, i) => setTimeout(() => n.classList.add("in"), i * 85))
            queue = []
            timer = 0
        }
        const io = new IntersectionObserver(
            (es) => {
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        if (!e.target.classList.contains("in")) queue.push(e.target)
                    } else if (e.boundingClientRect.top > 0) {
                        // left through the bottom (scrolling back up): reset so it plays again
                        e.target.classList.remove("in")
                    }
                })
                if (queue.length && !timer) timer = setTimeout(flush, 30)
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
        )
        el.querySelectorAll("[data-rv]").forEach((n) => io.observe(n))
        const safety = setTimeout(() => el.querySelectorAll("[data-rv]").forEach((n) => n.classList.add("in")), 9000)
        return () => {
            io.disconnect()
            clearTimeout(safety)
        }
    }, [phone, mid])

    // modal
    useEffect(() => {
        if (open < 0) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeM()
            if (e.key === "ArrowRight") step(1)
            if (e.key === "ArrowLeft") step(-1)
        }
        window.addEventListener("keydown", onKey)
        const prev = document.documentElement.style.overflow
        document.documentElement.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            document.documentElement.style.overflow = prev
        }
    }, [open])

    function openM(id: string) {
        lastFocus.current = document.activeElement as HTMLElement
        setOpen(ALL.findIndex((x) => x.id === id))
        requestAnimationFrame(() => requestAnimationFrame(() => {
            setShown(true)
            closeRef.current && closeRef.current.focus()
        }))
    }
    function closeM() {
        setShown(false)
        setTimeout(() => {
            setOpen(-1)
            lastFocus.current && lastFocus.current.focus()
        }, 420)
    }
    function step(d: number) {
        setSwap(true)
        setTimeout(() => {
            setOpen((i) => (i + d + ALL.length) % ALL.length)
            setSwap(false)
        }, 240)
    }

    const cur = open >= 0 ? ALL[open] : null
    const modal =
        cur && typeof document !== "undefined"
            ? createPortal(
                  <>
                      <div className={"mtl-scrim" + (shown ? " open" : "")} onClick={closeM} />
                      <div className={"mtl-m" + (shown ? " open" : "")} role="dialog" aria-modal="true" aria-label={cur.t}>
                          <style>{CSS}</style>
                          <div className={"swap" + (swap ? " out" : "")}>
                              <div className="img mtl-fill" style={{ ["--c" as any]: cur.c, ["--ink" as any]: cur.ink }}>
                                  {props["img_" + cur.id] && props["img_" + cur.id].src ? <Pic img={props["img_" + cur.id]} big /> : <span className="mtl-anton" style={{ fontSize: 44, padding: 24, textAlign: "center" }}>{cur.t}</span>}
                              </div>
                              <div className="panel mtl-glass mtl-rim">
                                  <div className="meta">{cur.tags}</div>
                                  <button ref={closeRef} className="close" aria-label="Close" onClick={closeM}><Icon d={IC.x} /></button>
                                  <div className="mtl-anton">{cur.t}</div>
                                  <p>{cur.d}</p>
                                  <a className="view" href={cur.href}>View case</a>
                              </div>
                          </div>
                          <div className="nav2">
                              <button className="mtl-glass mtl-rim" onClick={() => step(-1)}><Icon d={IC.left} size={18} />Previous</button>
                              <button className="mtl-glass mtl-rim" onClick={() => step(1)}>Next<Icon d={IC.right} size={18} /></button>
                          </div>
                      </div>
                  </>,
                  document.body
              )
            : null

    const byId = (id: string) => WORK.find((w) => w.id === id) as Item
    const pi = pk.id ? ALL.find((x) => x.id === pk.id) : null
    const pimg = pi ? props["img_" + pi.id] : null
    const peekEl =
        fine && !phone && !isCanvas && typeof document !== "undefined"
            ? createPortal(
                  <>
                  <div ref={tagRef} className={"mtl-tag" + (pk.on && pi ? " on" : "")} aria-hidden="true"><span>View case</span></div>
                  {wide ? <div ref={pkRef} className={"mtl-peek" + (pk.on && pk.panel && pi ? " on" : "")} aria-hidden="true">
                      {pi ? (
                          <div className="pk-in">
                              <div className="pk-img" style={{ background: pi.c, ["--ink" as any]: pi.ink }}>
                                  {pimg && pimg.src ? <Pic img={pimg} /> : pi.dev ? <div className="dev"><Device k={pi.dev} /></div> : <span className="mtl-anton">{pi.t}</span>}
                              </div>
                              <div className="pk-txt">
                                  <div className="pk-tags">{pi.tags}</div>
                                  <p>{pi.d}</p>
                              </div>
                          </div>
                      ) : null}
                  </div> : null}
                  </>,
                  document.body
              )
            : null
    const StripTag: any = phone ? "div" : "a"
    const strips = (list: Item[], perYear?: boolean) => (
        <div className={"mtl-own" + (perYear ? " mtl-ownc" : "")}>
            {list.map((o) => (
                <StripTag
                    key={o.id}
                    className="mtl-strip mtl-fill mtl-rim"
                    data-rv=""
                    {...(phone ? { role: "button", tabIndex: 0, "aria-haspopup": "dialog", onClick: () => openM(o.id), onKeyDown: (e: any) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openM(o.id) } } } : { href: o.href })}
                    aria-label={o.t + ", " + o.y}
                    style={{ ["--c" as any]: o.c, ["--ink" as any]: o.ink, gridColumn: perYear ? OWN.indexOf(o) + 1 : undefined }}
                    onMouseEnter={(e: any) => peek(o.id, e.currentTarget)}
                    onMouseLeave={() => peek(null)}
                    onFocus={(e: any) => peek(o.id, e.currentTarget, true)}
                    onBlur={() => peek(null)}
                >
                    <span className="lab">
                        <span className="mtl-anton">{o.t}</span>
                        <small>{o.y}</small>
                    </span>
                </StripTag>
            ))}
        </div>
    )

    return (
        <div ref={ref} className={"mtl" + (phone ? " ph" : mid ? " md" : "") + (dim ? " mtl-dim" : "")} style={props.style}>
            <style>{CSS}</style>
            <div className="mtl-grid mtl-heads">
                <div />
                <div className="mtl-head">Experience</div>
                <div className="mtl-head">Selected work</div>
                <div className="mtl-head">Personal projects</div>
            </div>
            <div className="mtl-grid">
                <div className="mtl-body">
                    {YEARS.map((yr) => {
                        const isShut = !!shut[yr.y]
                        const n = yr.work.length
                        return (
                            <div key={yr.y} className={"mtl-year" + (isShut ? " mtl-shut" : "")}>
                                <div className="mtl-y">{yr.y}</div>
                                <div className="mtl-exp" data-rv="">
                                    <b>{yr.role}</b>
                                    <span>{yr.kind}</span>
                                    <div className="mtl-cv">
                                        <div>
                                            <p>{yr.text}</p>
                                            {yr.chips.length ? <ul>{yr.chips.map((c) => <li key={c}>{c}</li>)}</ul> : null}
                                        </div>
                                    </div>
                                    <button
                                        className="mtl-chev"
                                        aria-expanded={!isShut}
                                        aria-label={(isShut ? "Show " : "Hide ") + yr.y + " work"}
                                        onClick={() => setShut((s) => Object.assign({}, s, { [yr.y]: !s[yr.y] }))}
                                    >
                                        <Icon d={IC.down} size={18} />
                                    </button>
                                </div>
                                {(yr as any).soon === false ? null : <div className="mtl-rail">
                                    <div className="mtl-fold">
                                        <div>
                                            {n ? yr.work.map((id) => (
                                                <div key={id} style={{ position: "relative" }}>
                                                    <span className="mtl-mk" aria-hidden="true" style={{ left: -26 }}><Icon d={IC.right} size={13} /></span>
                                                    <Row w={byId(id)} phone={phone} onOpen={openM} peek={peek} />
                                                </div>
                                            )) : (
                                                <div className="mtl-soon" data-rv="">{(yr as any).soon || "Case studies from this time are on the way."}</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mtl-sum">{n ? n + (n > 1 ? " projects" : " project") + " hidden" : "Nothing here yet"}</div>
                                </div>}
                                {phone || mid ? null : strips(OWN.filter((o) => o.y === yr.y), true)}
                            </div>
                        )
                    })}
                </div>

            </div>
            {phone || mid ? (
                <>
                    <div className="mtl-head mtl-ownhead">Personal projects</div>
                    {strips(OWN)}
                </>
            ) : null}
            {modal}
            {peekEl}
        </div>
    )
}

addPropertyControls(MidnightTimeline, {
    img_pay: { type: ControlType.ResponsiveImage, title: "Payments image" },
    img_int: { type: ControlType.ResponsiveImage, title: "Internal platform image" },
    img_art: { type: ControlType.ResponsiveImage, title: "Prototyping article image" },
    img_mob: { type: ControlType.ResponsiveImage, title: "Mobile approvals image" },
    img_mf: { type: ControlType.ResponsiveImage, title: "Mythical fighter image" },
    img_pp: { type: ControlType.ResponsiveImage, title: "Personal project image" },
    img_rk: { type: ControlType.ResponsiveImage, title: "RK racing image" },
})
