function rgbaOf(c: string, a: number) {
    const m = String(c || "").trim().match(/^#([0-9a-f]{6})/i)
    if (m) { const h = m[1]; return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})` }
    const r = String(c || "").match(/rgba?\(([^,]+),([^,]+),([^,)]+)/i)
    if (r) return `rgba(${r[1]},${r[2]},${r[3]},${a})`
    return `rgba(91,192,222,${a})`
}

// The welcome intro: a frosted-glass veil over the live animated backdrop (the page shows through,
// softly blurred), with Matt's model, the logo and a thin glowing line that fills as the site loads.
// When ready the line completes, flares, and the frost melts away to reveal the page.
function css(p: any) {
    const L = p.line
    return `
.mti{position:fixed;inset:0;z-index:2147483000;overflow:hidden;font-family:"Mona Sans",system-ui,sans-serif}
.mti-frost{position:absolute;inset:0;background:radial-gradient(70% 55% at 50% 45%,${rgbaOf(p.paper, 0.18)},${rgbaOf(p.paper, 0.5)}),${rgbaOf(p.paper, 0.3)};-webkit-backdrop-filter:blur(28px) saturate(150%);backdrop-filter:blur(28px) saturate(150%);will-change:opacity}
.mti-frost:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.22;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")}
.mti-veil{position:absolute;inset:0;background:${p.paper};animation:mtiVeil .7s cubic-bezier(.22,1,.36,1) .05s forwards}
.mti-content{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;transition:opacity .45s ease,transform .6s cubic-bezier(.22,1,.36,1)}
.mti-matt{width:min(240px,60vw);height:min(250px,34vh);margin-bottom:-6px;animation:mtiPop .9s cubic-bezier(.34,1.56,.64,1) both}
.mti-logo{position:relative;font-family:Caveat,cursive;font-weight:700;font-size:clamp(64px,12vw,96px);line-height:1;color:${p.ink};animation:mtiPop .9s cubic-bezier(.34,1.56,.64,1) both}
.mti-logo svg{position:absolute;left:4%;right:4%;bottom:-14px;width:92%;height:18px}
.mti-logo path{stroke-dasharray:130;stroke-dashoffset:130;animation:mtiDraw .8s .35s cubic-bezier(.22,1,.36,1) forwards}
.mti-sub{margin-top:14px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${p.slate};animation:mtiFade .6s .25s ease both}
.mti-line{position:relative;width:min(340px,70vw);height:3px;margin-top:30px;border-radius:3px;background:${rgbaOf(p.ink, 0.12)};animation:mtiFade .6s .35s ease both}
.mti-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:2px;transition:width ${p.min}s cubic-bezier(.3,.7,.2,1);background:linear-gradient(90deg,${rgbaOf(L, 0)},${rgbaOf(L, 0.85)} 35%,${L});box-shadow:0 0 8px ${rgbaOf(L, 0.95)},0 0 22px ${rgbaOf(L, 0.65)},0 0 48px ${rgbaOf(L, 0.35)}}
.mti-fill:after{content:"";position:absolute;right:-7px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:radial-gradient(circle,#fff 0,${L} 35%,${rgbaOf(L, 0)} 72%);box-shadow:0 0 14px 3px ${rgbaOf(L, 0.7)}}
.mti-line:before{content:"";position:absolute;inset:-1px 0;border-radius:2px;background:linear-gradient(90deg,transparent,${rgbaOf(L, 0.55)},transparent);background-size:40% 100%;background-repeat:no-repeat;animation:mtiSweep 1.7s cubic-bezier(.45,0,.55,1) infinite;opacity:.8}
.mti.go .mti-fill{width:84%}
.mti.out .mti-fill{width:100%;box-shadow:0 0 10px ${L},0 0 28px ${rgbaOf(L, 0.8)},0 0 60px ${rgbaOf(L, 0.45)};transition:width .4s cubic-bezier(.22,1,.36,1),box-shadow .3s ease .25s}
.mti.out .mti-content{opacity:0;transform:translateY(-14px) scale(.985);transition:opacity .5s ease .4s,transform .7s cubic-bezier(.65,0,.35,1) .38s}
.mti.out .mti-frost{opacity:0;transition:opacity .9s cubic-bezier(.65,0,.35,1) .5s}
@keyframes mtiVeil{to{opacity:0;visibility:hidden}}
@keyframes mtiSweep{from{background-position:-60% 0}to{background-position:160% 0}}
@keyframes mtiPop{from{opacity:0;transform:translateY(16px) scale(.9)}to{opacity:1;transform:none}}
@keyframes mtiFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes mtiDraw{to{stroke-dashoffset:0}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.mti-frost{background:${rgbaOf(p.paper, 0.92)}}}
@media (prefers-reduced-motion: reduce){
.mti *,.mti *:before,.mti *:after{animation:none!important}
.mti-veil{display:none}
.mti-logo path{stroke-dashoffset:0}
.mti-fill{width:100%;transition:none}
.mti.out{opacity:0;transition:opacity .35s ease}
.mti.out .mti-content,.mti.out .mti-frost{transform:none;transition:none}
}`
}
