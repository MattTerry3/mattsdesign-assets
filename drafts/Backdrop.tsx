import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Site backdrop: ONE shared WebGL shader, fixed behind every page. Each page only changes a few
// theme tokens (base gradient, two haze colours, intensity, motion, pointer, stars, spread,
// horizon). The renderer is shared across pages, so when you move to another page the tokens
// crossfade over 0.8s instead of hard-cutting.
//
// Building blocks: dark vertical gradient, soft vignette (edges ~25% darker), two cloud-like
// hazes made from domain-warped simplex noise drifting at different speeds, a darker zone behind
// the centre content column, a luminance cap (cream text stays WCAG AA on every theme),
// ±1/255 dither against banding, and a very fine animated film grain (CSS, full resolution).
// No speckles, hairlines, ripples or particles.
//
// Per-project colours come from the CMS (bind "Haze 1" / "Haze 2" / "Reading mode" on the case
// study page), so they are edited in Framer, not in code.

const FS = `precision highp float;
uniform vec2 R;uniform float T;uniform vec3 B0,B1,A1,A2;uniform float I,SP,HZ,LO;uniform vec2 P;uniform vec3 COL;uniform vec2 CAP;
vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
 vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
 vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
 vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
 vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
 vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*sn(p);p*=2.03;a*=.5;}return s;}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float haze(vec2 q,vec2 c,float r,float t,float seed){
 vec2 d=(q-c)*vec2(1.,1.15);float g=exp(-dot(d,d)/(2.*r*r));
 float cl=fbm(q*2.1+vec2(t*.7+seed,-t*.4));return g*smoothstep(-.55,.75,cl);}
void main(){
 vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;float asp=R.y/R.x;vec2 p=vec2(uv.x,uv.y*asp);float t=T;
 vec2 w=vec2(fbm(p*1.5+vec2(0.,t)),fbm(p*1.5+vec2(4.3,-t*1.3)));vec2 q=p+w*(.1+.05*SP);
 vec3 c=mix(B0,B1,smoothstep(0.,1.,uv.y));
 vec2 m1=vec2(.8+.05*sin(t*1.1),.06*asp+.03*cos(t*.9))+P;
 vec2 m2=vec2(.24+.06*cos(t*.7),.02*asp+.04*sin(t*.6));
 float h1=haze(q,m1,.2*SP,t,0.);float h2=haze(q,m2,.15*SP,t*1.35,7.3);
 c+=(A1*h1*.5+A2*h2*.36)*I;
 vec2 m3=vec2(.18+.05*sin(t*.5),.78*asp+.04*cos(t*.45));float h3=haze(q,m3,.26*SP,t*.8,3.1);
 c+=mix(A2,A1,.35)*h3*.34*I*LO;
 float hz=exp(-pow((1.-uv.y)/.2,2.));c+=mix(A1,A2,.5)*hz*HZ*.16*(.7+.3*fbm(vec2(uv.x*3.+t,0.)));
 float v=1.-smoothstep(.3,1.05,length((uv-.5)*vec2(1.15,1.)));c*=mix(.75,1.,v);
 float px=gl_FragCoord.x/R.x;float cd=exp(-pow(abs(px-COL.x)/max(COL.y,.01),4.));c*=1.-COL.z*cd;
 vec3 lc=pow(max(c,0.),vec3(2.2));float lu=dot(lc,vec3(.2126,.7152,.0722));if(lu>CAP.x){float nl=CAP.x+(lu-CAP.x)*CAP.y;c=pow(lc*(nl/lu),vec3(1./2.2));}
 c+=(hs(gl_FragCoord.xy+fract(T*7.)*91.)-.5)*(2./255.);
 gl_FragColor=vec4(c,1.);}`

const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E\")"

type V3 = [number, number, number]
type Tokens = { b0: V3; b1: V3; a1: V3; a2: V3; intensity: number; motion: number; pointer: number; spread: number; horizon: number; low: number; column: number; stars: boolean }

const hex = (h: string): V3 => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255]
const mix3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
const css3 = (v: V3, a = 1) => `rgba(${Math.round(v[0] * 255)},${Math.round(v[1] * 255)},${Math.round(v[2] * 255)},${a})`

// Page themes (the only things that differ between pages)
const BASE_TOP = hex("#070B1A"), BASE_BOTTOM = hex("#0E1630")
const CYAN = hex("#5BC0DE"), ELECTRIC = hex("#4D7CFF")
const THEMES: Record<string, Tokens> = {
    home: { b0: BASE_TOP, b1: BASE_BOTTOM, a1: CYAN, a2: ELECTRIC, intensity: 1, motion: 0.025, pointer: 1, spread: 1, horizon: 0, low: 0, column: 0.16, stars: false },
    about: { b0: BASE_TOP, b1: BASE_BOTTOM, a1: CYAN, a2: ELECTRIC, intensity: 0.85, motion: 0.025, pointer: 0, spread: 1.7, horizon: 1.4, low: 0, column: 0.16, stars: true },
    project: { b0: BASE_TOP, b1: BASE_BOTTOM, a1: CYAN, a2: ELECTRIC, intensity: 0.75, motion: 0.01, pointer: 0, spread: 1.3, horizon: 0, low: 0.7, column: 0.5, stars: false },
    reading: { b0: BASE_TOP, b1: BASE_BOTTOM, a1: CYAN, a2: ELECTRIC, intensity: 0.45, motion: 0, pointer: 0, spread: 1.3, horizon: 0, low: 0.6, column: 0.55, stars: false },
}

function parseColor(c: any): V3 | null {
    if (!c || typeof c !== "string") return null
    const s = c.trim()
    let m = s.match(/^#([0-9a-f]{6}|[0-9a-f]{3})\b/i)
    if (m) {
        let h = m[1]
        if (h.length === 3) h = h.split("").map((x) => x + x).join("")
        return hex("#" + h)
    }
    m = s.match(/rgba?\(([^)]+)\)/i)
    if (m) {
        const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat)
        if (v.length >= 3 && v.every((x) => !isNaN(x))) {
            if (v.length > 3 && v[3] === 0) return null
            return [v[0] / 255, v[1] / 255, v[2] / 255]
        }
    }
    return null
}

function tokensFor(props: any): Tokens {
    const isProject = props.theme === "project" || props.theme === "reading"
    const reading = props.theme === "reading" || (props.theme === "project" && props.reading === true)
    const t = { ...(THEMES[reading ? "reading" : props.theme] || THEMES.home) }
    if (isProject) {
        const a1 = parseColor(props.accent1), a2 = parseColor(props.accent2)
        if (a1) t.a1 = a1
        if (a2) t.a2 = a2
        else if (a1) t.a2 = mix3(a1, [1, 1, 1], 0.35)
        // the shared navy, tinted very slightly (5%) towards the project's colour
        t.b0 = mix3(BASE_TOP, t.a1, 0.05)
        t.b1 = mix3(BASE_BOTTOM, t.a1, 0.05)
    }
    return t
}

function fallbackCss(t: Tokens) {
    return `radial-gradient(45% 50% at 82% 6%, ${css3(t.a1, 0.3 * t.intensity)}, ${css3(t.a1, 0)} 70%), radial-gradient(35% 40% at 22% 2%, ${css3(t.a2, 0.22 * t.intensity)}, ${css3(t.a2, 0)} 70%), linear-gradient(180deg, ${css3(t.b0)}, ${css3(t.b1)})`
}

// ---------------- shared renderer (one canvas for the whole visit) ----------------
type Shared = {
    canvas: HTMLCanvasElement
    from: Tokens
    to: Tokens
    cur: Tokens
    fadeStart: number
    raf: number
    last: number
    clock: number
    pointer: [number, number]
    pTarget: [number, number]
    visible: boolean
    started: boolean
    kick: () => void
}
let S: Shared | null = null
const lerpT = (a: Tokens, b: Tokens, k: number): Tokens => ({
    b0: mix3(a.b0, b.b0, k), b1: mix3(a.b1, b.b1, k), a1: mix3(a.a1, b.a1, k), a2: mix3(a.a2, b.a2, k),
    intensity: a.intensity + (b.intensity - a.intensity) * k, motion: a.motion + (b.motion - a.motion) * k,
    pointer: a.pointer + (b.pointer - a.pointer) * k, spread: a.spread + (b.spread - a.spread) * k,
    horizon: a.horizon + (b.horizon - a.horizon) * k, low: a.low + (b.low - a.low) * k, column: a.column + (b.column - a.column) * k, stars: b.stars,
})
const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const FADE = 800

function makeShared(first: Tokens): Shared | null {
    const canvas = document.createElement("canvas")
    canvas.setAttribute("aria-hidden", "true")
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity 1.2s ease"
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false }) as WebGLRenderingContext | null
    if (!gl) return null
    const sh = (t: number, s: string) => {
        const o = gl.createShader(t) as WebGLShader
        gl.shaderSource(o, s)
        gl.compileShader(o)
        return o
    }
    const pr = gl.createProgram() as WebGLProgram
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"))
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null
    gl.useProgram(pr)
    const b = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const la = gl.getAttribLocation(pr, "a")
    gl.enableVertexAttribArray(la)
    gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0)
    const u: any = {}
    ;["R", "T", "B0", "B1", "A1", "A2", "I", "SP", "HZ", "LO", "P", "COL", "CAP"].forEach((n) => (u[n] = gl.getUniformLocation(pr, n)))
    gl.uniform2f(u.CAP, 0.05, 0.06)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches
    // ~34% resolution (soft noise, CSS scales it up); 30fps on desktop, 15fps on phones
    const SCALE = 0.34
    const STEP = 1000 / (desktop ? 30 : 15)
    const s: Shared = {
        canvas, from: first, to: first, cur: first, fadeStart: -1, raf: 0, last: 0, clock: 0.5,
        pointer: [0, 0], pTarget: [0, 0], visible: true, started: false, kick: () => {},
    }
    const draw = () => {
        const W = document.documentElement.clientWidth
        const w = Math.max(2, Math.round(W * SCALE))
        const h = Math.max(2, Math.round(window.innerHeight * SCALE))
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w
            canvas.height = h
            gl.viewport(0, 0, w, h)
        }
        const t = s.cur
        gl.uniform2f(u.R, w, h)
        gl.uniform1f(u.T, s.clock)
        gl.uniform3fv(u.B0, t.b0)
        gl.uniform3fv(u.B1, t.b1)
        gl.uniform3fv(u.A1, t.a1)
        gl.uniform3fv(u.A2, t.a2)
        gl.uniform1f(u.I, t.intensity)
        gl.uniform1f(u.SP, t.spread)
        gl.uniform1f(u.HZ, t.horizon)
        gl.uniform1f(u.LO, t.low)
        gl.uniform2f(u.P, s.pointer[0] * 0.08 * t.pointer, s.pointer[1] * 0.05 * t.pointer)
        // darker zone behind the centre content column (max ~1240px wide)
        const half = Math.min(620, W * 0.46) / W
        gl.uniform3f(u.COL, 0.5, half, t.column)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        if (!s.started) {
            s.started = true
            requestAnimationFrame(() => (canvas.style.opacity = "1"))
        }
    }
    const frame = (now: number) => {
        s.raf = 0
        if (!s.visible) return
        const fading = s.fadeStart >= 0
        if (now - s.last >= STEP || fading) {
            const dt = s.last ? Math.min(0.1, (now - s.last) / 1000) : 0
            s.last = now
            if (fading) {
                const k = Math.min(1, (now - s.fadeStart) / FADE)
                s.cur = lerpT(s.from, s.to, easeIO(k))
                if (k >= 1) s.fadeStart = -1
            }
            s.clock += dt * (reduce ? 0 : s.cur.motion)
            s.pointer[0] += (s.pTarget[0] - s.pointer[0]) * 0.06
            s.pointer[1] += (s.pTarget[1] - s.pointer[1]) * 0.06
            draw()
        }
        // still themes (motion 0) and reduced motion: stop once the crossfade has finished
        const pointerMoving = s.cur.pointer > 0.01 && Math.abs(s.pTarget[0] - s.pointer[0]) + Math.abs(s.pTarget[1] - s.pointer[1]) > 0.002
        const needs = s.fadeStart >= 0 || pointerMoving || (!reduce && s.cur.motion > 0)
        if (needs) s.raf = requestAnimationFrame(frame)
    }
    s.kick = () => {
        if (!s.raf && s.visible) {
            s.last = 0
            s.raf = requestAnimationFrame(frame)
        }
    }
    document.addEventListener("visibilitychange", () => {
        s.visible = document.visibilityState === "visible"
        if (s.visible) s.kick()
        else {
            cancelAnimationFrame(s.raf)
            s.raf = 0
        }
    })
    window.addEventListener("resize", () => draw())
    if (desktop && !reduce) {
        window.addEventListener(
            "pointermove",
            (e) => {
                s.pTarget = [e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5]
                if (s.cur.pointer > 0.01) s.kick()
            },
            { passive: true }
        )
    }
    draw()
    return s
}

function setTheme(t: Tokens) {
    if (!S) return
    if (JSON.stringify(S.to) === JSON.stringify(t)) return
    S.from = S.cur
    S.to = t
    S.fadeStart = performance.now()
    S.kick()
}

// ---------------- stars (About): up to 20 tiny static faint points, never behind text ----------------
const STAR_CSS = `.mtbd-star{position:absolute;border-radius:50%;background:#F4F8FF;box-shadow:0 0 6px 1px rgba(190,215,255,.55);pointer-events:none;opacity:0;transition:opacity .6s ease;transform:translate(-50%,-50%)}
.mtbd-star.on{opacity:var(--a);animation:mtbdTw var(--d) ease-in-out infinite alternate}
@keyframes mtbdTw{from{opacity:var(--a)}to{opacity:calc(var(--a) * .45)}}
@media (prefers-reduced-motion: reduce){.mtbd-star.on{animation:none}}
.mtbd-grain{position:absolute;left:-50%;top:-50%;width:200%;height:200%;pointer-events:none;background-image:${GRAIN};background-size:240px 240px;animation:mtbdGrain 1s steps(6) infinite;will-change:transform}
@keyframes mtbdGrain{0%{transform:translate3d(0,0,0)}20%{transform:translate3d(-37px,21px,0)}40%{transform:translate3d(18px,-44px,0)}60%{transform:translate3d(-12px,33px,0)}80%{transform:translate3d(41px,9px,0)}100%{transform:translate3d(0,0,0)}}
@media (prefers-reduced-motion: reduce){.mtbd-grain{animation:none}}`

function rand(seed: number) {
    let x = seed >>> 0
    return () => {
        x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0
        return x / 4294967296
    }
}
// a point is "behind content" if anything above the backdrop there is text, media, a control or a card
function blocked(x: number, y: number, host: Element) {
    if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return true
    const stack = (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []) as HTMLElement[]
    for (const el of stack) {
        if (el === host || host.contains(el)) return false
        if (el === document.body || el === document.documentElement) return false
        const tag = el.tagName.toUpperCase()
        if (tag === "IMG" || tag === "VIDEO" || tag === "SVG" || tag === "CANVAS" || tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "P" || /^H[1-6]$/.test(tag)) return true
        for (const n of Array.from(el.childNodes)) if (n.nodeType === 3 && (n.textContent || "").trim()) return true
        const cs = getComputedStyle(el)
        if (cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0) {
            const r = el.getBoundingClientRect()
            if (r.width < window.innerWidth * 0.95) return true
        }
        const bg = cs.backgroundColor.match(/rgba?\(([^)]+)\)/)
        if (bg) {
            const v = bg[1].split(",").map(parseFloat)
            if (v.length < 4 || v[3] > 0.05) {
                // the page background itself (full width) doesn't count, cards do
                const r = el.getBoundingClientRect()
                if (r.width < window.innerWidth * 0.95) return true
            }
        }
    }
    return false
}

function Stars({ host }: { host: React.RefObject<HTMLDivElement> }) {
    const wrap = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const box = wrap.current
        const h = host.current
        if (!box || !h) return
        const r = rand(20261212)
        const stars: HTMLDivElement[] = []
        for (let i = 0; i < 42; i++) {
            const d = document.createElement("div")
            d.className = "mtbd-star"
            d.style.left = (3 + r() * 94).toFixed(2) + "%"
            d.style.top = (Math.pow(r(), 1.3) * 76 + 3).toFixed(2) + "%"
            d.style.setProperty("--a", (0.55 + r() * 0.4).toFixed(2))
            d.style.setProperty("--d", (2.4 + r() * 3.5).toFixed(2) + "s")
            const k = r()
            const sz = k < 0.15 ? 3.2 : k < 0.5 ? 2.2 : 1.6
            d.style.width = d.style.height = sz + "px"
            box.appendChild(d)
            stars.push(d)
        }
        let tm: any = 0
        const check = () => {
            box.classList.remove("mtbd-scrolling")
            for (const s of stars) {
                const b = s.getBoundingClientRect()
                const cx = b.left + b.width / 2, cy = b.top + b.height / 2
                // the star and a 10px margin around it must be clear of content
                const bad = [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]].some(([dx, dy]) => blocked(cx + dx, cy + dy, h))
                s.classList.toggle("on", !bad)
            }
        }
        const onScroll = () => {
            clearTimeout(tm)
            tm = setTimeout(check, 180)
        }
        const t0 = setTimeout(check, 700)
        const iv = setInterval(check, 2500)
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            clearTimeout(tm)
            clearTimeout(t0)
            clearInterval(iv)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            stars.forEach((s) => s.remove())
        }
    }, [])
    return <div ref={wrap} aria-hidden="true" style={{ position: "absolute", inset: 0 }} />
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function Backdrop(props: any) {
    const host = useRef<HTMLDivElement>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const tokens = tokensFor(props)
    const key = JSON.stringify(tokens)

    useEffect(() => {
        if (isCanvas || !host.current) return
        let cancelled = false
        const adopt = () => {
            if (cancelled || !host.current) return
            if (!S) {
                S = makeShared(tokens)
                if (!S) return
            } else setTheme(tokens)
            // the one shared canvas moves into this page's backdrop (it keeps drawing, no restart)
            if (S.canvas.parentElement !== host.current) host.current.insertBefore(S.canvas, host.current.firstChild)
            S.kick()
        }
        // text and buttons first: the backdrop starts just after the page has painted
        let t: any = 0
        if (S) adopt()
        else t = setTimeout(adopt, 120)
        return () => {
            cancelled = true
            clearTimeout(t)
        }
    }, [key])

    const fixed: any = { position: isCanvas ? "absolute" : "fixed", inset: 0, width: "100%", height: isCanvas ? "100%" : "100vh", pointerEvents: "none" }
    return (
        <div aria-hidden="true" style={{ ...props.style, position: "relative", width: "100%", height: "100%", pointerEvents: "none" }}>
            <div ref={host} style={{ ...fixed, background: fallbackCss(tokens), overflow: "hidden", transform: "translateZ(0)" }}>
                {!isCanvas ? <style>{STAR_CSS}</style> : null}
                {!isCanvas ? <div className="mtbd-grain" style={{ opacity: 0.05 * (props.grain ?? 1) }} /> : null}
                {!isCanvas && tokens.stars ? <Stars host={host} /> : null}
            </div>
            {props.css ? <style>{props.css}</style> : null}
        </div>
    )
}

Backdrop.defaultProps = { theme: "home", accent1: "", accent2: "", reading: false, grain: 1, css: "" }
addPropertyControls(Backdrop, {
    theme: { type: ControlType.Enum, title: "Theme", options: ["home", "about", "project", "reading"], optionTitles: ["Home", "About (open sky)", "Project", "Reading (still)"], defaultValue: "home" },
    accent1: { type: ControlType.Color, title: "Haze 1", optional: true, hidden: (p: any) => p.theme !== "project" && p.theme !== "reading" },
    accent2: { type: ControlType.Color, title: "Haze 2", optional: true, hidden: (p: any) => p.theme !== "project" && p.theme !== "reading" },
    reading: { type: ControlType.Boolean, title: "Reading mode", defaultValue: false, hidden: (p: any) => p.theme !== "project" },
    grain: { type: ControlType.Number, title: "Film grain", min: 0, max: 2, step: 0.1, defaultValue: 1 },
    css: { type: ControlType.String, title: "Page CSS", displayTextArea: true, defaultValue: "" },
})
