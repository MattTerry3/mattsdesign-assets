import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Behaviour-only helpers for the canvas-built timeline on Home.
// All content (years, Experience text, chips, projects, colours, images) lives on the
// canvas and in the Projects CMS. These helpers find layers by NAME, so keep these names:
//   TL Year, TL Year label, TL Experience, TL Details, TL Work, TL Work list, TL Soon, TL Hidden,
//   TL Row, TL Strip, TL Fill, TL Eyebrow, TL Title, TL Desc, TL Tags, TL Image, TL Strip title
// TimelineFX: hover colour fill + text colour, dim others, pinned preview (1100px+),
// "View case" pill, phone modal with Previous/Next, blur-in reveals.
// TimelineFold: the round chevron in each year's Experience column.

const N = (n: string) => '[data-framer-name="' + n + '"]'
const ROW = N("TL Row")
const STRIP = N("TL Strip")
const ITEM = ROW + "," + STRIP

const IC = {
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

const T = (sel: string, css: string) => sel + "{" + css + "}"
const TXT = (scope: string) => scope + " p," + scope + " h1," + scope + " h2," + scope + " h3," + scope + " span"

// Global CSS. Server-rendered with the page so there is no flash, and it applies on the canvas too.
const CSS = [
    ":root{--mtl-ease:cubic-bezier(.16,1,.3,1)}",
    T(ITEM, "transition:opacity .45s var(--mtl-ease)"),
    T(ROW + "," + STRIP, "-webkit-tap-highlight-color:transparent"),
    T(N("TL Fill"), "opacity:0!important;transition:opacity .3s ease;pointer-events:none"),
    T(N("TL Strip title"), "writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap"),
    T(N("TL Image"), "display:none!important"),
    T(N("TL Tags"), "display:none!important"),
    T(STRIP + " " + N("TL Desc"), "display:none!important"),
    // eyebrow takes a hint of the project colour at rest
    T(ROW + " " + N("TL Eyebrow") + "," + ROW + " " + N("TL Eyebrow") + " *", "--framer-text-color:color-mix(in srgb,var(--c,#FBF3E8) 22%,#FBF3E8)!important;color:color-mix(in srgb,var(--c,#FBF3E8) 22%,#FBF3E8)!important"),
    T(TXT(ROW + " " + N("TL Text")) + "," + TXT(STRIP + " " + N("TL Label")), "transition:color .3s ease"),
    // hover / keyboard focus = solid square of the project colour, text in its ink colour
    "@media (hover:hover){" +
        T(ROW + ":hover " + N("TL Fill") + "," + STRIP + ":hover " + N("TL Fill"), "opacity:1!important") +
        T(TXT(ROW + ":hover " + N("TL Text")) + "," + TXT(STRIP + ":hover " + N("TL Label")) + "," + ROW + ":hover " + N("TL Text") + " *," + STRIP + ":hover " + N("TL Label") + " *", "--framer-text-color:var(--ink,#FBF3E8)!important;color:var(--ink,#FBF3E8)!important") +
        T("body:has(" + ROW + ":hover," + STRIP + ":hover) :is(" + ROW + "," + STRIP + "):not(:hover)", "opacity:.5!important") +
        "}",
    T(ROW + ":focus-visible " + N("TL Fill") + "," + STRIP + ":focus-visible " + N("TL Fill"), "opacity:1!important"),
    T(ROW + ":focus-visible " + N("TL Text") + " *," + STRIP + ":focus-visible " + N("TL Label") + " *", "--framer-text-color:var(--ink,#FBF3E8)!important;color:var(--ink,#FBF3E8)!important"),
    T(ROW + ":focus-visible," + STRIP + ":focus-visible," + ".mtl-fold:focus-visible,.mtl-m button:focus-visible,.mtl-m a:focus-visible", "outline:3px solid #5BC0DE!important;outline-offset:3px"),
    // fold
    T(N("TL Hidden"), "display:none!important"),
    T(".mtl-shut " + N("TL Hidden"), "display:flex!important"),
    T(".mtl-shut " + N("TL Details") + ",.mtl-shut " + N("TL Work list") + ",.mtl-shut " + N("TL Soon"), "height:0!important;min-height:0!important;opacity:0;overflow:hidden!important;padding-top:0!important;padding-bottom:0!important;margin:0!important;border:0!important"),
    // reveals (only once JS runs, so the no-script page shows everything)
    T(".mtl-anim :is(" + ROW + "," + STRIP + "," + N("TL Experience") + "," + N("TL Soon") + "):not(.in)", "opacity:0!important;filter:blur(8px);transform:translateY(34px);transition:opacity .8s ease,filter .9s ease,transform 1.1s var(--mtl-ease)"),
    T(".mtl-anim :is(" + ROW + "," + STRIP + "," + N("TL Experience") + "," + N("TL Soon") + ").in", "filter:none;transform:none;transition:opacity .8s ease,filter .9s ease,transform 1.1s var(--mtl-ease)"),
    
    // pinned preview + pill
    ".mtl-peek{position:fixed;left:0;top:0;z-index:9990;width:360px;pointer-events:none;opacity:0;transition:opacity .22s ease;color:#FBF3E8;font-family:'Mona Sans',sans-serif;will-change:transform,opacity}",
    ".mtl-peek *,.mtl-m *{box-sizing:border-box}",
    ".mtl-peek.on{opacity:1}",
    ".mtl-peek .pk-in{transform:scale(.96) translateY(10px);transition:transform .5s var(--mtl-ease);box-shadow:0 34px 70px -24px rgba(0,0,0,.75)}",
    ".mtl-peek.on .pk-in{transform:none}",
    ".mtl-peek .pk-img{aspect-ratio:16/10;display:grid;place-items:center;overflow:hidden;color:var(--ink)}",
    ".mtl-img{display:block;width:100%;height:100%;object-fit:cover}",
    ".mtl-anton{font-family:'Anton','Anton Placeholder',sans-serif;text-transform:uppercase;line-height:.95;letter-spacing:.005em;font-weight:400}",
    ".mtl-peek .pk-img .mtl-anton{font-size:56px;padding:24px;text-align:center}",
    ".mtl-peek .pk-txt{background:#0B132B;padding:16px 20px 18px;border:1px solid rgba(251,243,232,.16);border-top:0}",
    ".mtl-peek .pk-tags{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;line-height:1.5}",
    ".mtl-peek p{margin:0;font-size:14px;line-height:1.45;opacity:.75}",
    ".mtl-tag{position:fixed;left:0;top:0;z-index:9991;pointer-events:none;will-change:transform}",
    ".mtl-tag span{display:block;font-family:'Mona Sans',sans-serif;font-size:13px;font-weight:650;color:#0B132B;background:#5BC0DE;padding:8px 14px;border-radius:999px;box-shadow:0 10px 26px -8px rgba(91,192,222,.55),inset 0 1px 0 rgba(255,255,255,.5);opacity:0;transform:scale(.6);transform-origin:0 0;transition:opacity .2s ease,transform .35s var(--mtl-ease)}",
    ".mtl-tag.on span{opacity:1;transform:none}",
    "@media (hover:none),(pointer:coarse){.mtl-peek,.mtl-tag{display:none}}",
    // phone modal
    ".mtl-scrim{position:fixed;inset:0;z-index:9998;background:rgba(11,19,43,.5);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;transition:opacity .45s}",
    ".mtl-scrim.open{opacity:1}",
    ".mtl-m{position:fixed;left:14px;right:14px;top:50%;z-index:9999;color:#FBF3E8;font-family:'Mona Sans',sans-serif;opacity:0;transform:translateY(calc(-50% + 40px)) scale(.94);transition:opacity .45s,transform .65s var(--mtl-ease);max-width:520px;margin:0 auto}",
    ".mtl-m.open{opacity:1;transform:translateY(-50%)}",
    ".mtl-m .img{height:min(32vh,250px);border-radius:26px 26px 0 0;display:grid;place-items:center;overflow:hidden;position:relative;color:var(--ink);background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 42%),var(--c)}",
    ".mtl-glass{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.025));-webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 24px 60px -26px rgba(0,0,0,.65)}",
    ".mtl-rim:after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.2px;pointer-events:none;background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(255,255,255,.16) 30%,rgba(255,255,255,.04) 58%,rgba(255,255,255,.4));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}",
    ".mtl-m .panel{border-radius:0 0 26px 26px;padding:20px 20px 22px;background:linear-gradient(180deg,rgba(28,37,65,.82),rgba(11,19,43,.9))}",
    ".mtl-m .meta{font-size:12px;line-height:1.6;font-weight:600;letter-spacing:.08em;text-transform:uppercase;opacity:.75;padding-right:48px}",
    ".mtl-m .close{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;color:#FBF3E8;display:grid;place-items:center;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);cursor:pointer}",
    ".mtl-m .panel .mtl-anton{font-size:38px;margin:10px 0 8px}",
    ".mtl-m p{margin:0;font-size:15px;line-height:1.45;opacity:.9}",
    ".mtl-m .view{display:block;margin-top:18px;text-align:center;background:#5BC0DE;color:#0B132B;font-weight:700;font-size:15px;padding:16px;border-radius:999px;text-decoration:none;box-shadow:0 10px 30px -8px rgba(91,192,222,.6),inset 0 1px 0 rgba(255,255,255,.6)}",
    ".mtl-m .nav2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}",
    ".mtl-m .nav2 button{border-radius:999px;padding:15px 18px;font:inherit;font-size:14px;font-weight:600;color:#FBF3E8;display:flex;align-items:center;gap:8px;border:0;cursor:pointer}",
    ".mtl-m .nav2 button:last-child{justify-content:flex-end}",
    ".mtl-m .swap{transition:opacity .25s,transform .45s var(--mtl-ease)}",
    ".mtl-m .swap.out{opacity:0;transform:translateX(-24px)}",
    // chevron
    ".mtl-fold{width:100%;height:100%;border-radius:50%;border:0;padding:0;color:#FBF3E8;display:grid;place-items:center;cursor:pointer;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);transition:transform .6s var(--mtl-ease),background .3s}",
    ".mtl-fold:hover{background:rgba(255,255,255,.16)}",
    ".mtl-fold[aria-expanded=false]{transform:rotate(-90deg)}",
    "@media (prefers-reduced-motion: reduce){" + ITEM + ",.mtl-m,.mtl-m *,.mtl-scrim,.mtl-peek,.mtl-peek *,.mtl-tag span,.mtl-fold," + N("TL Fill") + "{transition:none!important;animation:none!important}.mtl-anim :is(" + ITEM + "," + N("TL Experience") + "," + N("TL Soon") + "){opacity:1!important;filter:none!important;transform:none!important}}",
].join("\n")

type Data = { el: HTMLElement; t: string; d: string; tags: string; img: string; alt: string; c: string; ink: string; href: string; strip: boolean }

function visible(el: Element) {
    return !!(el as HTMLElement).offsetParent || (el as HTMLElement).getClientRects().length > 0
}
function txt(el: Element, name: string) {
    const n = el.querySelector(N(name))
    return n ? (n.textContent || "").trim() : ""
}
function lum(c: string) {
    const m = c.match(/[\d.]+/g)
    if (!m || m.length < 3) return 0
    const f = (v: number) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
    }
    return 0.2126 * f(+m[0]) + 0.7152 * f(+m[1]) + 0.0722 * f(+m[2])
}
// best text colour on the project colour: midnight ink or white, whichever contrasts more
function inkFor(c: string) {
    const L = lum(c)
    const onWhite = 1.05 / (L + 0.05)
    const onInk = (L + 0.05) / (lum("rgb(11,19,43)") + 0.05)
    return onInk >= onWhite ? "#0B132B" : "#FFFFFF"
}
function paint(el: HTMLElement) {
    const f = el.querySelector(N("TL Fill")) as HTMLElement | null
    if (!f) return
    const c = getComputedStyle(f).backgroundColor
    if (!c || c === "rgba(0, 0, 0, 0)" || c === "transparent") return
    el.style.setProperty("--c", c)
    el.style.setProperty("--ink", inkFor(c))
}
function read(el: HTMLElement): Data {
    paint(el)
    const im = el.querySelector(N("TL Image") + " img") as HTMLImageElement | null
    const a = el.closest("a[href]") as HTMLAnchorElement | null
    const cs = getComputedStyle(el)
    return {
        el,
        t: txt(el, "TL Title") || txt(el, "TL Strip title"),
        d: txt(el, "TL Desc"),
        tags: txt(el, "TL Tags"),
        img: im ? im.currentSrc || im.src : "",
        alt: im ? im.alt || "" : "",
        c: cs.getPropertyValue("--c").trim() || "#1C2541",
        ink: cs.getPropertyValue("--ink").trim() || "#FFFFFF",
        href: (el.getAttribute("href") || (a && a.getAttribute("href")) || "").trim(),
        strip: el.matches(STRIP),
    }
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function TimelineFX(props: { style?: any }) {
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [fine, setFine] = useState(false)
    const [wide, setWide] = useState(false)
    const [phone, setPhone] = useState(false)
    const [pk, setPk] = useState<{ d: Data | null; on: boolean }>({ d: null, on: false })
    const pkRef = useRef<HTMLDivElement>(null)
    const tagRef = useRef<HTMLDivElement>(null)
    const hov = useRef<HTMLElement | null>(null)
    const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, w: 360, raf: 0, snap: true, cx: -200, cy: -200, lx: -200, ly: -200, on: false })
    const [list, setList] = useState<Data[]>([])
    const [open, setOpen] = useState(-1)
    const [shown, setShown] = useState(false)
    const [swap, setSwap] = useState(false)
    const closeRef = useRef<HTMLButtonElement>(null)
    const lastFocus = useRef<HTMLElement | null>(null)

    // media
    useEffect(() => {
        if (isCanvas || typeof window === "undefined" || !window.matchMedia) return
        const a = window.matchMedia("(hover: hover) and (pointer: fine)")
        const b = window.matchMedia("(max-width: 809.98px)")
        const set = () => {
            setFine(a.matches)
            setPhone(b.matches)
            setWide(window.innerWidth >= 1100)
        }
        set()
        a.addEventListener("change", set)
        b.addEventListener("change", set)
        window.addEventListener("resize", set)
        return () => {
            a.removeEventListener("change", set)
            b.removeEventListener("change", set)
            window.removeEventListener("resize", set)
        }
    }, [])

    // colour every row from its fill layer (also on the canvas so the eyebrow tint shows)
    useEffect(() => {
        if (typeof document === "undefined") return
        const run = () => document.querySelectorAll<HTMLElement>(ITEM).forEach(paint)
        run()
        const t1 = setTimeout(run, 400)
        const t2 = setTimeout(run, 1500)
        return () => {
            clearTimeout(t1)
            clearTimeout(t2)
        }
    }, [phone])

    // phone: rows become buttons that open the project sheet
    useEffect(() => {
        if (isCanvas || typeof document === "undefined") return
        const items = Array.from(document.querySelectorAll<HTMLElement>(ITEM))
        items.forEach((el) => {
            if (phone) {
                el.setAttribute("data-mtl-tap", "")
                el.setAttribute("role", "button")
                el.setAttribute("aria-haspopup", "dialog")
            } else {
                el.removeAttribute("data-mtl-tap")
                el.removeAttribute("role")
                el.removeAttribute("aria-haspopup")
            }
        })
        if (!phone) return
        const onClick = (e: MouseEvent) => {
            const t = e.target as Element | null
            const el = t && t.closest ? (t.closest(ITEM) as HTMLElement | null) : null
            if (!el) return
            e.preventDefault()
            e.stopPropagation()
            openM(el)
        }
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== " ") return
            const el = (e.target as Element).closest && ((e.target as Element).closest(ITEM) as HTMLElement | null)
            if (!el) return
            e.preventDefault()
            openM(el)
        }
        document.addEventListener("click", onClick, true)
        document.addEventListener("keydown", onKey, true)
        return () => {
            document.removeEventListener("click", onClick, true)
            document.removeEventListener("keydown", onKey, true)
        }
    }, [phone])

    // blur-in reveals, replay when scrolling back up
    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        if (!("IntersectionObserver" in window)) return
        const body = document.body
        body.classList.add("mtl-anim")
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
                    } else if (e.boundingClientRect.top > 0) e.target.classList.remove("in")
                })
                if (queue.length && !timer) timer = setTimeout(flush, 30)
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
        )
        const sel = ITEM + "," + N("TL Experience") + "," + N("TL Soon")
        document.querySelectorAll(sel).forEach((n) => io.observe(n))
        const safety = setTimeout(() => document.querySelectorAll(sel).forEach((n) => n.classList.add("in")), 9000)
        return () => {
            io.disconnect()
            clearTimeout(safety)
        }
    }, [phone])

    // pinned preview (work rows, 1100px+) and the "View case" pill
    function frame() {
        const p = pos.current
        let moving = false
        const el = pkRef.current
        if (el) {
            if (p.snap) {
                p.x = p.tx
                p.y = p.ty
                p.snap = false
            } else {
                p.x += (p.tx - p.x) * 0.16
                p.y += (p.ty - p.y) * 0.16
            }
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
        const el = pkRef.current
        if (!row || !el) return
        const yr = row.closest(N("TL Year")) as HTMLElement | null
        if (!yr) return
        const exp = Array.from(yr.querySelectorAll(N("TL Experience"))).find(visible) as HTMLElement | undefined
        const work = Array.from(yr.querySelectorAll(N("TL Work"))).find(visible) as HTMLElement | undefined
        if (!exp || !work) return
        const left = exp.getBoundingClientRect().left - 12
        const right = work.getBoundingClientRect().left - 18
        const w = Math.max(300, right - left)
        if (Math.abs(w - p.w) > 1) {
            p.w = w
            el.style.width = w + "px"
        }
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
        if (isCanvas || !fine || phone) return
        const p = pos.current
        const enter = (el: HTMLElement, focus: boolean) => {
            if (!p.on) p.snap = true
            p.on = true
            hov.current = el
            if (focus) {
                const r = el.getBoundingClientRect()
                p.cx = p.lx = r.left + r.width * 0.5
                p.cy = p.ly = r.top + r.height * 0.5
            }
            setPk({ d: read(el), on: true })
            requestAnimationFrame(target)
            kick()
        }
        const leave = () => {
            p.on = false
            setPk((s) => ({ d: s.d, on: false }))
        }
        const over = (e: PointerEvent) => {
            const el = (e.target as Element).closest && ((e.target as Element).closest(ITEM) as HTMLElement | null)
            if (el && el !== hov.current) enter(el, false)
            else if (el && !p.on) enter(el, false)
        }
        const out = (e: PointerEvent) => {
            const el = (e.target as Element).closest && ((e.target as Element).closest(ITEM) as HTMLElement | null)
            if (!el) return
            const to = e.relatedTarget as Element | null
            if (to && el.contains(to)) return
            hov.current = null
            leave()
        }
        const fin = (e: FocusEvent) => {
            const el = (e.target as Element).closest && ((e.target as Element).closest(ITEM) as HTMLElement | null)
            if (el) enter(el, true)
        }
        const fout = (e: FocusEvent) => {
            const el = (e.target as Element).closest && ((e.target as Element).closest(ITEM) as HTMLElement | null)
            if (el) leave()
        }
        const mv = (e: PointerEvent) => {
            p.cx = e.clientX
            p.cy = e.clientY
            kick()
        }
        const sc = () => {
            if (p.on) target()
        }
        document.addEventListener("pointerover", over, true)
        document.addEventListener("pointerout", out, true)
        document.addEventListener("focusin", fin, true)
        document.addEventListener("focusout", fout, true)
        window.addEventListener("pointermove", mv, { passive: true })
        window.addEventListener("scroll", sc, { passive: true })
        window.addEventListener("resize", sc)
        return () => {
            document.removeEventListener("pointerover", over, true)
            document.removeEventListener("pointerout", out, true)
            document.removeEventListener("focusin", fin, true)
            document.removeEventListener("focusout", fout, true)
            window.removeEventListener("pointermove", mv)
            window.removeEventListener("scroll", sc)
            window.removeEventListener("resize", sc)
            cancelAnimationFrame(p.raf)
            p.raf = 0
        }
    }, [fine, phone, wide])

    // modal
    function openM(el: HTMLElement) {
        const all = Array.from(document.querySelectorAll<HTMLElement>(ITEM)).filter(visible).map(read)
        const i = Math.max(0, all.findIndex((x) => x.el === el))
        lastFocus.current = el
        setList(all)
        setOpen(i)
        requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                setShown(true)
                closeRef.current && closeRef.current.focus()
            })
        )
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
            setOpen((i) => (i + d + list.length) % Math.max(1, list.length))
            setSwap(false)
        }, 240)
    }
    useEffect(() => {
        if (open < 0) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeM()
            if (e.key === "Tab") {
                const m = document.querySelector(".mtl-m") as HTMLElement | null
                if (m) {
                    const f = Array.from(m.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'))
                    if (f.length) {
                        const first = f[0],
                            last = f[f.length - 1],
                            a = document.activeElement
                        if (e.shiftKey && (a === first || !m.contains(a))) {
                            e.preventDefault()
                            last.focus()
                        } else if (!e.shiftKey && (a === last || !m.contains(a))) {
                            e.preventDefault()
                            first.focus()
                        }
                    }
                }
            }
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
    }, [open, list])

    const cur = open >= 0 ? list[open] : null
    const modal =
        cur && typeof document !== "undefined"
            ? createPortal(
                  <>
                      <div className={"mtl-scrim" + (shown ? " open" : "")} onClick={closeM} />
                      <div className={"mtl-m" + (shown ? " open" : "")} role="dialog" aria-modal="true" aria-label={cur.t}>
                          <div className={"swap" + (swap ? " out" : "")}>
                              <div className="img" style={{ ["--c" as any]: cur.c, ["--ink" as any]: cur.ink }}>
                                  {cur.img ? <img className="mtl-img" src={cur.img} alt={cur.alt} /> : <span className="mtl-anton" style={{ fontSize: 44, padding: 24, textAlign: "center" }}>{cur.t}</span>}
                              </div>
                              <div className="panel mtl-glass mtl-rim">
                                  <div className="meta">{cur.tags}</div>
                                  <button ref={closeRef} className="close" aria-label="Close" onClick={closeM}>
                                      <Icon d={IC.x} />
                                  </button>
                                  <div className="mtl-anton">{cur.t}</div>
                                  {cur.d ? <p>{cur.d}</p> : null}
                                  {cur.href ? <a className="view" href={cur.href}>View case</a> : null}
                              </div>
                          </div>
                          <div className="nav2">
                              <button className="mtl-glass mtl-rim" onClick={() => step(-1)}>
                                  <Icon d={IC.left} size={18} />
                                  Previous
                              </button>
                              <button className="mtl-glass mtl-rim" onClick={() => step(1)}>
                                  Next
                                  <Icon d={IC.right} size={18} />
                              </button>
                          </div>
                      </div>
                  </>,
                  document.body
              )
            : null

    const pi = pk.d
    const peekEl =
        fine && !phone && !isCanvas && typeof document !== "undefined"
            ? createPortal(
                  <>
                      <div ref={tagRef} className={"mtl-tag" + (pk.on && pi ? " on" : "")} aria-hidden="true">
                          <span>View case</span>
                      </div>
                      {wide ? (
                          <div ref={pkRef} className={"mtl-peek" + (pk.on && pi && !pi.strip ? " on" : "")} aria-hidden="true">
                              {pi && !pi.strip ? (
                                  <div className="pk-in">
                                      <div className="pk-img" style={{ background: pi.c, ["--ink" as any]: pi.ink }}>
                                          {pi.img ? <img className="mtl-img" src={pi.img} alt="" /> : <span className="mtl-anton">{pi.t}</span>}
                                      </div>
                                      <div className="pk-txt">
                                          <div className="pk-tags">{pi.tags}</div>
                                          {pi.d ? <p>{pi.d}</p> : null}
                                      </div>
                                  </div>
                              ) : null}
                          </div>
                      ) : null}
                  </>,
                  document.body
              )
            : null

    return (
        <div style={{ ...props.style, pointerEvents: "none" }} aria-hidden="true">
            <style>{CSS}</style>
            {modal}
            {peekEl}
        </div>
    )
}

/**
 * Round chevron that folds a year's details and work away.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export function TimelineFold(props: { style?: any }) {
    const ref = useRef<HTMLButtonElement>(null)
    const [open, setOpen] = useState(true)
    const [year, setYear] = useState("")
    useEffect(() => {
        const b = ref.current
        if (!b) return
        const yr = b.closest(N("TL Year")) as HTMLElement | null
        if (yr) setYear(txt(yr, "TL Year label"))
    }, [])
    function toggle() {
        const b = ref.current
        const next = !open
        setOpen(next)
        const yr = b && (b.closest(N("TL Year")) as HTMLElement | null)
        if (!yr) return
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const targets = Array.from(yr.querySelectorAll<HTMLElement>(N("TL Details") + "," + N("TL Work list") + "," + N("TL Soon"))).filter(visible)
        const hidden = yr.querySelectorAll(N("TL Hidden"))
        const n = Array.from(yr.querySelectorAll(ROW)).filter(visible).length
        hidden.forEach((h) => {
            const t = h.querySelector("p") || h
            t.textContent = n ? n + (n > 1 ? " projects hidden" : " project hidden") : "Nothing here yet"
        })
        const ease = "cubic-bezier(.16,1,.3,1)"
        if (!next) {
            const hs = targets.map((t) => t.offsetHeight)
            yr.classList.add("mtl-shut")
            if (!reduced) targets.forEach((t, i) => t.animate([{ height: hs[i] + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 650, easing: ease }))
        } else {
            yr.classList.remove("mtl-shut")
            if (!reduced)
                targets.forEach((t) => {
                    const h = t.offsetHeight
                    t.animate([{ height: "0px", opacity: 0, overflow: "hidden" }, { height: h + "px", opacity: 1, overflow: "hidden" }], { duration: 650, easing: ease })
                })
        }
    }
    return (
        <button
            ref={ref}
            type="button"
            className="mtl-fold"
            aria-expanded={open}
            aria-label={(open ? "Hide " : "Show ") + (year ? year + " " : "") + "work"}
            onClick={toggle}
            style={{ ...props.style }}
        >
            <Icon d={IC.down} size={18} />
        </button>
    )
}

addPropertyControls(TimelineFX, {})
addPropertyControls(TimelineFold, {})
