import { useEffect, useRef } from "react"
import { addPropertyControls, RenderTarget } from "framer"

// Toolkit (draft): Pascal-style numbered rows divided by thin full-width hairlines.
// Each row: number, Anton title, a Phosphor icon tile in its colour, and chamfered
// grain chips. Rows blur and rise in as they scroll into view.

const IC: Record<string, string> = {"magnifying-glass": "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z", "pen-nib": "M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z", "sparkle": "M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z", "users-three": "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z", "eye": "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"}

const ROWS = [
    { n: "01", t: "Research", c: "#5BC0DE", ink: "#0B132B", icon: "magnifying-glass", chips: ["UserZoom", "Client interviews", "A/B testing", "Analytics", "Complaint data"] },
    { n: "02", t: "Design", c: "#D97706", ink: "#0B132B", icon: "pen-nib", chips: ["Figma", "FigJam", "Design systems", "Journey mapping", "Interaction design"] },
    { n: "03", t: "Prototyping & AI", c: "#C9B8F5", ink: "#0B132B", icon: "sparkle", chips: ["Figma prototypes", "Claude", "MCP", "Figma Make"] },
    { n: "04", t: "Ways of working", c: "#2E8B57", ink: "#FFFFFF", icon: "users-three", chips: ["Double Diamond", "Lean Six Sigma", "Agile", "Stakeholder management", "Developer handover"] },
    { n: "05", t: "Accessibility", c: "#4D7CFF", ink: "#FFFFFF", icon: "eye", chips: ["WCAG 2.2 AA", "DAC Champion", "Keyboard & screen readers"] },
]

const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\")"

const CSS = [
    ".mtk{--ease:cubic-bezier(.16,1,.3,1);width:100%;color:#FBF3E8;font-family:'Mona Sans',sans-serif}",
    ".mtk *{box-sizing:border-box}",
    ".mtk-top{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:36px}",
    ".mtk-eb{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.7;margin-bottom:12px}",
    ".mtk h2{margin:0;font-family:'Anton','Anton Placeholder',sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(40px,5vw,60px);line-height:.95}",
    ".mtk h2 em{font-style:normal;color:#5BC0DE}",
    ".mtk-lede{max-width:420px;font-size:16px;line-height:1.5;opacity:.78;margin:0}",
    ".mtk-row{display:grid;grid-template-columns:72px 64px minmax(160px,.9fr) 2fr;align-items:center;gap:20px;padding:26px 0;border-top:1px solid rgba(251,243,232,.18)}",
    ".mtk-row:last-child{border-bottom:1px solid rgba(251,243,232,.18)}",
    ".mtk-n{font-size:13px;font-weight:600;letter-spacing:.1em;opacity:.65}",
    ".mtk-tile{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 50%),var(--c);color:var(--ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 12px 26px -12px var(--c)}",
    ".mtk-t{font-family:'Anton','Anton Placeholder',sans-serif;text-transform:uppercase;font-size:30px;line-height:1}",
    ".mtk ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}",
    ".mtk li{position:relative;font-size:14px;font-weight:600;padding:11px 16px;color:#FBF3E8;background:" + GRAIN + ",linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05));background-size:120px,auto;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);filter:drop-shadow(3px 4px 0 rgba(0,0,0,.35));transition:transform .4s var(--ease),background .3s}",
    "@media (hover:hover){.mtk li:hover{transform:translate(-2px,-2px);background:" + GRAIN + ",linear-gradient(180deg,color-mix(in srgb,var(--c) 45%,transparent),color-mix(in srgb,var(--c) 22%,transparent))}}",
    ".mtk-anim [data-rv]{opacity:0;filter:blur(12px);transform:translateY(26px);transition:opacity .9s ease,filter 1s ease,transform 1.2s var(--ease)}",
    ".mtk-anim [data-rv].in{opacity:1;filter:none;transform:none}",
    "@media (max-width:760px){.mtk-top{display:block}.mtk-lede{margin-top:14px}.mtk-row{grid-template-columns:48px 1fr;gap:12px 14px}.mtk-n{display:none}.mtk-tile{width:44px;height:44px;border-radius:12px}.mtk-t{font-size:24px}.mtk ul{grid-column:1/3}.mtk li{font-size:13px;padding:9px 13px}}",
    "@media (prefers-reduced-motion: reduce){.mtk *{transition:none!important}}",
].join("\n")

export default function Toolkit(props) {
    const ref = useRef<HTMLDivElement>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    useEffect(() => {
        const el = ref.current
        if (!el || isCanvas || !("IntersectionObserver" in window)) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        el.classList.add("mtk-anim")
        let q: Element[] = []
        let tm: any = 0
        const io = new IntersectionObserver((es) => {
            es.forEach((e) => { if (e.isIntersecting) { q.push(e.target); io.unobserve(e.target) } })
            if (q.length && !tm) tm = setTimeout(() => { q.forEach((n, i) => setTimeout(() => n.classList.add("in"), i * 85)); q = []; tm = 0 }, 30)
        }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" })
        el.querySelectorAll("[data-rv]").forEach((n) => io.observe(n))
        const safety = setTimeout(() => el.querySelectorAll("[data-rv]").forEach((n) => n.classList.add("in")), 9000)
        return () => { io.disconnect(); clearTimeout(safety) }
    }, [])
    return (
        <section ref={ref} className="mtk" style={props.style} aria-labelledby="mtk-h">
            <style>{CSS}</style>
            <div className="mtk-top">
                <div data-rv="">
                    <div className="mtk-eb">Toolkit</div>
                    <h2 id="mtk-h">What I <em>work with</em></h2>
                </div>
                <p className="mtk-lede" data-rv="">From the first interview to handover, these are the methods and tools I reach for.</p>
            </div>
            <div>
                {ROWS.map((r) => (
                    <div key={r.n} className="mtk-row" data-rv="" style={{ ["--c" as any]: r.c, ["--ink" as any]: r.ink }}>
                        <span className="mtk-n">{r.n}</span>
                        <span className="mtk-tile" aria-hidden="true">
                            <svg width="28" height="28" viewBox="0 0 256 256" fill="currentColor"><path d={IC[r.icon]} /></svg>
                        </span>
                        <h3 className="mtk-t" style={{ margin: 0, fontWeight: 400 }}>{r.t}</h3>
                        <ul>{r.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                    </div>
                ))}
            </div>
        </section>
    )
}

addPropertyControls(Toolkit, {})
