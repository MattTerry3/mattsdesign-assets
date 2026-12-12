import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

/*
 * Image lightbox (behaviour only, no content).
 * Drop ONE instance on a page. Every content image inside "Scope" (default: the page's <main>) becomes clickable
 * and opens a full-screen viewer: zoom (scroll, pinch, double-click/tap, + / - keys), drag to pan, arrows / swipe
 * between images, Esc or X to close. Images in links, buttons, nav, header and footer are skipped, and so is
 * anything smaller than "Min size". Caption = the image's alt text (set it in the CMS).
 * To exclude a layer, give it a name containing "~nozoom" (adds data-mt-lb-off via Framer's data-framer-name).
 */

// ImageLightbox core: plain DOM, no dependencies. Exported as installLightbox(opts) -> uninstall()
// Behaviour only: finds content images inside `scope`, makes them open a zoomable full-screen viewer.
function installLightbox(opts: any): () => void {
    const o = Object.assign(
        {
            scope: "main",
            minSize: 140,
            hint: true,
            zIndex: 2147482000,
            ink: "#FBF3E8",
            glass: "rgba(11, 19, 43, 0.8)",
            scrim: "rgba(6, 10, 24, 0.93)",
            font: '"Mona Sans", sans-serif',
        },
        opts || {}
    )
    if (typeof window === "undefined" || typeof document === "undefined") return () => {}
    const W: any = window
    const D: any = document
    if (W.__mtLightbox) return () => {}
    W.__mtLightbox = true

    const reduce = () => W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches
    const MAX = 5
    const STEP = 1.5
    const ATTR = "data-mt-lb"
    const EXCLUDE = "a, button, nav, header, footer, [role=button], [aria-hidden=true], [data-mt-lb-off], [data-framer-name*='nozoom'], .mtl-m, .mtl-peek, .mtlb"

    // ---------- styles ----------
    const css = D.createElement("style")
    css.setAttribute("data-mt-lb-css", "")
    css.textContent = [
        `img[${ATTR}]{cursor:zoom-in;transition:transform .5s cubic-bezier(.16,1,.3,1),filter .3s}`,
        `img[${ATTR}]:hover{transform:scale(1.015);filter:brightness(1.04)}`,
        `img[${ATTR}]:focus-visible{outline:3px solid #5BC0DE!important;outline-offset:-6px!important;border-radius:inherit}`,
        `@media (prefers-reduced-motion: reduce){img[${ATTR}],img[${ATTR}]:hover{transition:none;transform:none}}`,
        `.mtlb{position:fixed;inset:0;z-index:${o.zIndex};font-family:${o.font};color:${o.ink};-webkit-font-smoothing:antialiased;opacity:0;transition:opacity .22s ease}`,
        `.mtlb.is-open{opacity:1}`,
        `.mtlb-scrim{position:absolute;inset:0;background:${o.scrim};-webkit-backdrop-filter:blur(18px) saturate(120%);backdrop-filter:blur(18px) saturate(120%)}`,
        `.mtlb-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;padding:72px 24px 136px}`,
        `.mtlb-img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:14px;box-shadow:0 30px 80px -20px rgba(0,0,0,.7);transform-origin:50% 50%;will-change:transform;cursor:zoom-in;-webkit-user-drag:none;transition:transform .32s cubic-bezier(.16,1,.3,1),opacity .2s;opacity:0}`,
        `.mtlb-img.is-ready{opacity:1}`,
        `.mtlb.is-zoomed .mtlb-img{cursor:grab;border-radius:4px}`,
        `.mtlb.is-dragging .mtlb-img{cursor:grabbing;transition:opacity .2s}`,
        `.mtlb.is-open .mtlb-img.is-enter{animation:mtlbIn .38s cubic-bezier(.16,1,.3,1)}`,
        `@keyframes mtlbIn{from{opacity:0;scale:.96}to{opacity:1;scale:1}}`,
        `.mtlb-glass{background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.02)),${o.glass};-webkit-backdrop-filter:blur(12px) saturate(140%);backdrop-filter:blur(12px) saturate(140%);border:1px solid rgba(255,255,255,.14);box-shadow:0 14px 32px -14px rgba(3,6,18,.7)}`,
        `.mtlb-btn{appearance:none;-webkit-appearance:none;margin:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;width:44px;height:44px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background .2s}`,
        `.mtlb-btn:hover{background:rgba(255,255,255,.1)}`,
        `.mtlb-btn:focus-visible{outline:3px solid #5BC0DE;outline-offset:2px}`,
        `.mtlb-btn[disabled]{opacity:.35;cursor:default;background:transparent}`,
        `.mtlb-btn svg{width:20px;height:20px;display:block}`,
        `.mtlb-close{position:absolute;top:16px;right:16px}`,
        `.mtlb-bar{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;white-space:nowrap}`,
        `.mtlb-sep{width:1px;height:22px;background:rgba(255,255,255,.16);margin:0 6px}`,
        `.mtlb-label{min-width:52px;text-align:center;font-size:13px;font-weight:600;letter-spacing:.02em;font-variant-numeric:tabular-nums;padding:0 4px}`,
        `.mtlb-cap{position:absolute;left:50%;bottom:calc(82px + env(safe-area-inset-bottom,0px));margin:0;transform:translateX(-50%);max-width:min(680px,calc(100% - 48px));text-align:center;font-size:14px;line-height:1.45;color:rgba(251,243,232,.86);text-wrap:pretty;pointer-events:none;transition:opacity .2s}`,
        `.mtlb.is-zoomed .mtlb-cap{opacity:0}`,
        `.mtlb-hint{position:absolute;left:50%;top:22px;white-space:nowrap;transform:translateX(-50%);font-size:13px;font-weight:500;padding:10px 16px;border-radius:999px;pointer-events:none;transition:opacity .4s}`,
        `.mtlb-hint.is-gone{opacity:0}`,
        `.mtlb-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}`,
        `@media (max-width:640px){.mtlb-stage{padding:68px 10px 132px}.mtlb-hint{top:16px;font-size:12px;padding:9px 14px}.mtlb-zoombtn{display:none}.mtlb-close{top:10px;right:10px}.mtlb-bar{bottom:calc(14px + env(safe-area-inset-bottom,0px))}.mtlb-cap{bottom:calc(72px + env(safe-area-inset-bottom,0px));font-size:13px}}`,
        `@media (prefers-reduced-motion: reduce){.mtlb,.mtlb-img,.mtlb-hint,.mtlb-cap{transition:none!important;animation:none!important}}`,
    ].join("\n")
    D.head.appendChild(css)

    // ---------- icons (Phosphor-style line, 256 grid) ----------
    const svg = (inner) =>
        `<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`
    const I = {
        x: svg('<line x1="200" y1="56" x2="56" y2="200"/><line x1="200" y1="200" x2="56" y2="56"/>'),
        plus: svg('<circle cx="112" cy="112" r="80"/><line x1="168.57" y1="168.57" x2="224" y2="224"/><line x1="80" y1="112" x2="144" y2="112"/><line x1="112" y1="80" x2="112" y2="144"/>'),
        minus: svg('<circle cx="112" cy="112" r="80"/><line x1="168.57" y1="168.57" x2="224" y2="224"/><line x1="80" y1="112" x2="144" y2="112"/>'),
        reset: svg('<polyline points="24 56 24 104 72 104"/><path d="M67.59,192A88,88,0,1,0,65.77,65.77L24,104"/>'),
        prev: svg('<line x1="216" y1="128" x2="40" y2="128"/><polyline points="112 56 40 128 112 200"/>'),
        next: svg('<line x1="40" y1="128" x2="216" y2="128"/><polyline points="144 56 216 128 144 200"/>'),
    }

    // ---------- find + enhance images ----------
    const scopeEl = () => D.querySelector(o.scope) || D.body
    const eligible = (img) => {
        if (!img || img.tagName !== "IMG") return false
        if (img.closest(EXCLUDE)) return false
        const r = img.getBoundingClientRect()
        const w = r.width || img.width
        const h = r.height || img.height
        if (w < o.minSize || h < o.minSize * 0.5) return false
        return true
    }
    const labelFor = (img) => {
        const alt = (img.getAttribute("alt") || "").trim()
        return alt ? `View image full screen: ${alt}` : "View image full screen"
    }
    const enhance = () => {
        const root = scopeEl()
        if (!root) return
        root.querySelectorAll("img").forEach((img) => {
            if (img.hasAttribute(ATTR)) return
            if (!img.complete && !img.getBoundingClientRect().width) {
                img.addEventListener("load", schedule, { once: true })
                return
            }
            if (!eligible(img)) return
            img.setAttribute(ATTR, "")
            img.setAttribute("tabindex", "0")
            img.setAttribute("role", "button")
            img.setAttribute("aria-haspopup", "dialog")
            img.setAttribute("aria-label", labelFor(img))
            img.setAttribute("draggable", "false")
        })
    }
    let raf = 0
    const schedule = () => {
        if (raf) return
        raf = W.requestAnimationFrame(() => {
            raf = 0
            enhance()
        })
    }
    const mo = new MutationObserver(schedule)
    mo.observe(D.body, { childList: true, subtree: true })
    W.addEventListener("resize", schedule)
    schedule()
    const late = [600, 2000, 5000].map((t) => W.setTimeout(schedule, t))

    const fullSrc = (img) => {
        const cur = img.currentSrc || img.src || ""
        let best = cur
        let bestW = 0
        const ss = img.getAttribute("srcset") || ""
        ss.split(",").forEach((part) => {
            const [u, d] = part.trim().split(/\s+/)
            const n = parseFloat(d || "0")
            if (u && n > bestW) {
                bestW = n
                best = u
            }
        })
        try {
            const u = new URL(best, location.href)
            if (/framerusercontent\.com$|assets\.mattsdesign\.com$/.test(u.hostname)) {
                u.search = ""
                return { low: cur, high: u.href }
            }
            return { low: cur, high: u.href }
        } catch (e) {
            return { low: cur, high: best }
        }
    }

    // ---------- viewer ----------
    let ui: any = null
    let list: any[] = []
    let idx = 0
    let opener: any = null
    let prevOverflow = ""
    let s = 1, tx = 0, ty = 0
    let hintTimer = 0

    const build = () => {
        const root = D.createElement("div")
        root.className = "mtlb"
        root.setAttribute("role", "dialog")
        root.setAttribute("aria-modal", "true")
        root.setAttribute("aria-label", "Image viewer")
        root.innerHTML = `
<div class="mtlb-scrim"></div>
<div class="mtlb-stage"><img class="mtlb-img" alt="" draggable="false"/></div>
<p class="mtlb-cap"></p>
<div class="mtlb-hint mtlb-glass" aria-hidden="true"></div>
<button type="button" class="mtlb-btn mtlb-glass mtlb-close" aria-label="Close image viewer">${I.x}</button>
<div class="mtlb-bar mtlb-glass" role="toolbar" aria-label="Image controls">
  <button type="button" class="mtlb-btn mtlb-nav" data-a="prev" aria-label="Previous image">${I.prev}</button>
  <span class="mtlb-label mtlb-nav mtlb-count" aria-live="polite"></span>
  <button type="button" class="mtlb-btn mtlb-nav" data-a="next" aria-label="Next image">${I.next}</button>
  <span class="mtlb-sep mtlb-nav mtlb-zoombtn" aria-hidden="true"></span>
  <button type="button" class="mtlb-btn mtlb-zoombtn" data-a="out" aria-label="Zoom out">${I.minus}</button>
  <span class="mtlb-label mtlb-zoombtn mtlb-zoom" aria-hidden="true">100%</span>
  <button type="button" class="mtlb-btn mtlb-zoombtn" data-a="in" aria-label="Zoom in">${I.plus}</button>
  <button type="button" class="mtlb-btn" data-a="reset" aria-label="Reset zoom">${I.reset}</button>
</div>
<span class="mtlb-sr mtlb-status" aria-live="polite"></span>`
        const q = (sel) => root.querySelector(sel)
        return {
            root,
            stage: q(".mtlb-stage"),
            img: q(".mtlb-img"),
            cap: q(".mtlb-cap"),
            hint: q(".mtlb-hint"),
            close: q(".mtlb-close"),
            bar: q(".mtlb-bar"),
            count: q(".mtlb-count"),
            zoom: q(".mtlb-zoom"),
            status: q(".mtlb-status"),
            btn: (a) => q(`[data-a="${a}"]`),
        }
    }

    const base = () => {
        // rendered (unscaled) size of the image and the stage
        const st = ui.stage.getBoundingClientRect()
        return { w: ui.img.offsetWidth, h: ui.img.offsetHeight, sw: st.width, sh: st.height, sx: st.left, sy: st.top }
    }
    const clamp = () => {
        const b = base()
        const mx = Math.max(0, (b.w * s - b.sw) / 2 + 24)
        const my = Math.max(0, (b.h * s - b.sh) / 2 + 24)
        if (s <= 1) { tx = 0; ty = 0; return }
        tx = Math.min(mx, Math.max(-mx, tx))
        ty = Math.min(my, Math.max(-my, ty))
    }
    const apply = (animate) => {
        clamp()
        ui.img.style.transition = animate === false ? "opacity .2s" : ""
        ui.img.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`
        ui.root.classList.toggle("is-zoomed", s > 1.001)
        ui.zoom.textContent = Math.round(s * 100) + "%"
        ui.btn("out").disabled = s <= 1.001
        ui.btn("in").disabled = s >= MAX - 0.001
        ui.btn("reset").disabled = s <= 1.001
        ui.img.style.cursor = ""
    }
    // zoom to scale n keeping client point (cx, cy) fixed
    const zoomAt = (n, cx, cy, animate) => {
        n = Math.min(MAX, Math.max(1, n))
        const b = base()
        const px = cx - (b.sx + b.sw / 2)
        const py = cy - (b.sy + b.sh / 2)
        tx = px - ((px - tx) * n) / s
        ty = py - ((py - ty) * n) / s
        s = n
        apply(animate)
    }
    const zoomCentre = (n) => {
        const b = base()
        zoomAt(n, b.sx + b.sw / 2, b.sy + b.sh / 2, true)
        ui.status.textContent = `Zoom ${Math.round(s * 100)}%`
    }
    const reset = (animate) => {
        s = 1; tx = 0; ty = 0
        apply(animate)
    }

    const show = (i, first) => {
        idx = (i + list.length) % list.length
        const el = list[idx]
        const { low, high } = fullSrc(el)
        const alt = (el.getAttribute("alt") || "").trim()
        reset(false)
        const im = ui.img
        im.classList.remove("is-ready", "is-enter")
        im.alt = alt || `Project image ${idx + 1} of ${list.length}`
        im.removeAttribute("srcset")
        im.src = low
        const ready = () => {
            im.classList.add("is-ready")
            if (first && !reduce()) im.classList.add("is-enter")
        }
        if (im.complete && im.naturalWidth) ready()
        else im.onload = ready
        if (high && high !== low) {
            const pre = new Image()
            pre.onload = () => {
                if (list[idx] === el) im.src = high
            }
            pre.src = high
        }
        ui.cap.textContent = alt
        ui.cap.style.display = alt ? "" : "none"
        const many = list.length > 1
        ui.root.querySelectorAll(".mtlb-nav").forEach((n) => (n.style.display = many ? "" : "none"))
        ui.count.textContent = many ? `${idx + 1} / ${list.length}` : ""
        if (many) ui.count.setAttribute("aria-label", `Image ${idx + 1} of ${list.length}`)
    }

    const focusables = () =>
        Array.from<any>(ui.root.querySelectorAll("button")).filter((b) => !b.disabled && b.offsetParent !== null)

    const open = (img) => {
        const root = scopeEl()
        list = Array.from<any>((root || D).querySelectorAll(`img[${ATTR}]`)).filter((n) => n.isConnected && n.getBoundingClientRect().width > 0)
        if (!list.length) list = [img]
        const start = Math.max(0, list.indexOf(img))
        opener = img
        ui = build()
        D.body.appendChild(ui.root)
        prevOverflow = D.documentElement.style.overflow
        D.documentElement.style.overflow = "hidden"
        D.documentElement.classList.add("mtlb-open")
        show(start, true)
        wire()
        W.requestAnimationFrame(() => ui && ui.root.classList.add("is-open"))
        ui.close.focus({ preventScroll: true })
        if (o.hint) {
            const touch = W.matchMedia && W.matchMedia("(pointer: coarse)").matches
            ui.hint.textContent = touch ? "Pinch or double-tap to zoom" : "Scroll or double-click to zoom, drag to move"
            hintTimer = W.setTimeout(() => ui && ui.hint.classList.add("is-gone"), 2600)
        } else ui.hint.style.display = "none"
    }

    const close = () => {
        if (!ui) return
        const r = ui.root
        W.clearTimeout(hintTimer)
        unwire()
        D.documentElement.style.overflow = prevOverflow
        D.documentElement.classList.remove("mtlb-open")
        ui = null
        const done = () => r.remove()
        if (reduce()) done()
        else {
            r.classList.remove("is-open")
            W.setTimeout(done, 230)
        }
        if (opener && opener.isConnected) opener.focus({ preventScroll: true })
        opener = null
    }

    const go = (d) => {
        if (list.length < 2) return
        show(idx + d, false)
    }

    // ---------- pointer: drag, pinch, double tap, swipe ----------
    const pts = new Map()
    let g: any = null // gesture state
    let lastTap = { t: 0, x: 0, y: 0 }

    const onDown = (e) => {
        if (!ui) return
        if (e.target.closest(".mtlb-btn, .mtlb-bar")) return
        ui.stage.setPointerCapture && ui.stage.setPointerCapture(e.pointerId)
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (pts.size === 1) {
            g = { type: "one", x0: e.clientX, y0: e.clientY, tx0: tx, ty0: ty, moved: 0, onImg: e.target === ui.img, t0: Date.now() }
        } else if (pts.size === 2) {
            const [a, b] = Array.from<any>(pts.values())
            g = { type: "pinch", d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: s, moved: 99 }
        }
    }
    const onMove = (e) => {
        if (!ui || !pts.has(e.pointerId) || !g) return
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (g.type === "pinch" && pts.size >= 2) {
            const [a, b] = Array.from<any>(pts.values())
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            ui.root.classList.add("is-dragging")
            zoomAt(g.s0 * (d / g.d0), (a.x + b.x) / 2, (a.y + b.y) / 2, false)
        } else if (g.type === "one") {
            const dx = e.clientX - g.x0
            const dy = e.clientY - g.y0
            g.moved = Math.max(g.moved, Math.hypot(dx, dy))
            if (s > 1.001) {
                ui.root.classList.add("is-dragging")
                tx = g.tx0 + dx
                ty = g.ty0 + dy
                apply(false)
            } else if (g.moved > 8) {
                // swipe preview at 1x
                ui.img.style.transition = "opacity .2s"
                ui.img.style.transform = Math.abs(dx) > Math.abs(dy) ? `translate3d(${dx * 0.6}px,0,0)` : `translate3d(0,${Math.max(0, dy) * 0.6}px,0)`
            }
        }
    }
    const onUp = (e) => {
        if (!ui || !pts.has(e.pointerId)) return
        pts.delete(e.pointerId)
        ui.root.classList.remove("is-dragging")
        if (!g) return
        if (g.type === "pinch") {
            if (pts.size === 1) {
                const [p] = Array.from<any>(pts.values())
                g = { type: "one", x0: p.x, y0: p.y, tx0: tx, ty0: ty, moved: 99, onImg: false, t0: 0 }
            } else g = null
            if (s < 1.02) reset(true)
            return
        }
        const dx = e.clientX - g.x0
        const dy = e.clientY - g.y0
        const wasTap = g.moved < 8 && Date.now() - g.t0 < 400
        const onImg = g.onImg
        g = null
        if (wasTap) {
            const now = Date.now()
            const dbl = now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30
            lastTap = { t: dbl ? 0 : now, x: e.clientX, y: e.clientY }
            if (dbl && onImg) {
                if (s > 1.001) reset(true)
                else zoomAt(2.5, e.clientX, e.clientY, true)
                ui.status.textContent = `Zoom ${Math.round(s * 100)}%`
                return
            }
            if (!onImg && s <= 1.001) {
                // tap on the dark area closes (after a short wait so a double tap is not lost)
                const t = now
                W.setTimeout(() => {
                    if (ui && lastTap.t === t) close()
                }, 260)
            }
            return
        }
        if (s <= 1.001) {
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) && list.length > 1) go(dx < 0 ? 1 : -1)
            else if (dy > 110 && Math.abs(dy) > Math.abs(dx)) close()
            else reset(true)
        }
    }
    const onWheel = (e) => {
        if (!ui) return
        e.preventDefault()
        const k = e.ctrlKey ? 0.012 : 0.0022
        const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
        zoomAt(s * Math.exp(-dy * k), e.clientX, e.clientY, false)
    }
    const onKey = (e) => {
        if (!ui) return
        const k = e.key
        if (k === "Escape") { e.preventDefault(); close(); return }
        if (k === "Tab") {
            const f = focusables()
            if (!f.length) { e.preventDefault(); return }
            const first = f[0], last = f[f.length - 1]
            const a = D.activeElement
            if (e.shiftKey && (a === first || !ui.root.contains(a))) { e.preventDefault(); last.focus() }
            else if (!e.shiftKey && (a === last || !ui.root.contains(a))) { e.preventDefault(); first.focus() }
            return
        }
        const zoomed = s > 1.001
        if (k === "+" || k === "=") { e.preventDefault(); zoomCentre(s * STEP); return }
        if (k === "-" || k === "_") { e.preventDefault(); zoomCentre(s / STEP); return }
        if (k === "0") { e.preventDefault(); reset(true); return }
        if (k === "ArrowLeft" || k === "ArrowRight" || k === "ArrowUp" || k === "ArrowDown") {
            if (zoomed) {
                e.preventDefault()
                const d = 60
                if (k === "ArrowLeft") tx += d
                if (k === "ArrowRight") tx -= d
                if (k === "ArrowUp") ty += d
                if (k === "ArrowDown") ty -= d
                apply(true)
            } else if (k === "ArrowLeft" || k === "ArrowRight") {
                e.preventDefault()
                go(k === "ArrowLeft" ? -1 : 1)
            }
        }
    }
    const onBar = (e) => {
        const b = e.target.closest("[data-a]")
        if (!b || !ui) return
        const a = b.getAttribute("data-a")
        if (a === "prev") go(-1)
        else if (a === "next") go(1)
        else if (a === "in") zoomCentre(s * STEP)
        else if (a === "out") zoomCentre(s / STEP)
        else if (a === "reset") { reset(true); ui.status.textContent = "Zoom 100%" }
        if (b.disabled) (ui.close).focus()
    }
    const onResize = () => ui && apply(false)
    const onDbl = (e) => e.preventDefault()

    const wire = () => {
        ui.stage.addEventListener("pointerdown", onDown)
        ui.stage.addEventListener("pointermove", onMove)
        ui.stage.addEventListener("pointerup", onUp)
        ui.stage.addEventListener("pointercancel", onUp)
        ui.stage.addEventListener("wheel", onWheel, { passive: false })
        ui.stage.addEventListener("dblclick", onDbl)
        ui.close.addEventListener("click", close)
        ui.bar.addEventListener("click", onBar)
        D.addEventListener("keydown", onKey, true)
        W.addEventListener("resize", onResize)
    }
    const unwire = () => {
        pts.clear()
        g = null
        D.removeEventListener("keydown", onKey, true)
        W.removeEventListener("resize", onResize)
    }

    // ---------- open triggers (event delegation) ----------
    const hit = (e) => {
        const t = e.target
        const img = t && t.closest ? t.closest(`img[${ATTR}]`) : null
        return img
    }
    const onClick = (e) => {
        const img = hit(e)
        if (!img || ui) return
        e.preventDefault()
        e.stopPropagation()
        open(img)
    }
    const onOpenKey = (e) => {
        if (ui) return
        if (e.key !== "Enter" && e.key !== " ") return
        const img = hit(e)
        if (!img) return
        e.preventDefault()
        open(img)
    }
    D.addEventListener("click", onClick, true)
    D.addEventListener("keydown", onOpenKey)

    return () => {
        close()
        mo.disconnect()
        late.forEach((t) => W.clearTimeout(t))
        if (raf) W.cancelAnimationFrame(raf)
        W.removeEventListener("resize", schedule)
        D.removeEventListener("click", onClick, true)
        D.removeEventListener("keydown", onOpenKey)
        D.querySelectorAll(`img[${ATTR}]`).forEach((img) => {
            ;[ATTR, "tabindex", "role", "aria-haspopup", "aria-label", "draggable"].forEach((a) => img.removeAttribute(a))
        })
        css.remove()
        W.__mtLightbox = false
    }
}


/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function ImageLightbox(props: {
    scope?: string
    minSize?: number
    hint?: boolean
    style?: React.CSSProperties
}) {
    const { scope = "main", minSize = 140, hint = true, style } = props
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    React.useEffect(() => {
        if (onCanvas) return
        return installLightbox({ scope, minSize, hint })
    }, [onCanvas, scope, minSize, hint])
    if (onCanvas) {
        return (
            <div
                style={{
                    ...style,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "6px 10px",
                    borderRadius: 999,
                    background: "rgba(11,19,43,0.8)",
                    border: "1px dashed rgba(91,192,222,0.7)",
                    color: "#FBF3E8",
                    font: '600 11px "Mona Sans", sans-serif',
                    whiteSpace: "nowrap",
                }}
            >
                Image lightbox (invisible on site)
            </div>
        )
    }
    return <div aria-hidden="true" style={{ ...style, pointerEvents: "none", width: 1, height: 1, overflow: "hidden" }} />
}

addPropertyControls(ImageLightbox, {
    scope: { type: ControlType.String, title: "Scope", defaultValue: "main", description: "CSS selector for the area whose images open full screen." },
    minSize: { type: ControlType.Number, title: "Min size", defaultValue: 140, min: 40, max: 600, step: 10, unit: "px" },
    hint: { type: ControlType.Boolean, title: "Zoom hint", defaultValue: true },
})
