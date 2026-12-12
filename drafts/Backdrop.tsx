import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Page backdrop: a slow, domain-warped noise field with soft light pools, faint wavy bands,
// sparse speckles and fine grain. Fixed behind the page.
// Looks:
//  - Midnight (default): the site's dark navy sky.
//  - Night sky: a lighter indigo night with a layer of crisp, gently twinkling stars.
//  - Sky colour: when set (e.g. bound to a CMS colour field), the Midnight sky is re-tinted
//    in that colour (dark base + glows in the colour). Empty = no tint.
// Static gradient on the canvas and without WebGL; one still frame for reduced motion.

const FS = "precision highp float;uniform vec2 R;uniform float T;uniform vec3 B0,B1,C1,C2,C3,S,BC;uniform vec2 CAP;\n  vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}\n  float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);\n   vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);\n   vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));\n   vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;\n   vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);\n   vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}\n  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*sn(p);p*=2.03;a*=.5;}return s;}\n  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n  void main(){vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;vec2 p=vec2(uv.x,uv.y*R.y/R.x);float t=T*.025;\n   vec2 w=vec2(fbm(p*1.8+vec2(0.,t)),fbm(p*1.8+vec2(4.3,-t)));vec2 q=p+w*.09;\n   float band=sin((q.y*26.+fbm(q*3.+t)*3.))*.5+.5; band=smoothstep(.92,1.,band);\n   vec3 base=mix(B0,B1,smoothstep(1.,0.,uv.y));\n   float sky=exp(-pow(length((q-vec2(.82+.04*sin(t),.02))*vec2(1.,1.2)),2.)/(2.*.13*.13));\n   float blu=exp(-pow(length((q-vec2(.6+.05*cos(t*1.2),.0))*vec2(.8,1.3)),2.)/(2.*.09*.09));\n   float amb=exp(-pow(length((q-vec2(.08,.55+.03*sin(t)))*vec2(1.,.9)),2.)/(2.*.16*.16));\n   vec3 c=base+C1*sky*S.x+C2*blu*S.y+C3*amb*S.z;\n   c+=BC*band*.035;\n   vec2 g=q*90.;vec2 cell=floor(g);float sp=hs(cell);float d=length(fract(g)-.5);\n   c+=vec3(.7,.8,1.)*step(.985,sp)*smoothstep(.35,0.,d)*(.18+.12*sin(T*.25+sp*40.))*(sky+blu+.25);\n   vec3 lc=pow(max(c,0.),vec3(2.2));float lu=dot(lc,vec3(.2126,.7152,.0722));if(lu>CAP.x){float nl=CAP.x+(lu-CAP.x)*CAP.y;c=pow(lc*(nl/lu),vec3(1./2.2));}\n   gl_FragColor=vec4(c,1.);}"

const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")"

type V3 = [number, number, number]
type Palette = { b0: V3; b1: V3; c1: V3; c2: V3; c3: V3; s: V3; bc: V3; cap: [number, number]; fallback: string }

// The site's original midnight sky (unchanged values)
const MIDNIGHT: Palette = {
    b0: [0.043, 0.075, 0.169], b1: [0.07, 0.11, 0.23],
    c1: [0.36, 0.75, 0.87], c2: [0.3, 0.49, 1], c3: [0.85, 0.47, 0.02], s: [0.42, 0.38, 0.1], bc: [0.55, 0.68, 1],
    cap: [0.05, 0.06],
    fallback: "radial-gradient(40% 50% at 85% 4%, rgba(91,192,222,.38), rgba(91,192,222,0) 70%), radial-gradient(30% 40% at 62% 0%, rgba(77,124,255,.32), rgba(77,124,255,0) 70%), radial-gradient(40% 40% at 6% 60%, rgba(217,119,6,.10), rgba(217,119,6,0) 70%), linear-gradient(180deg, #111C3A, #0B132B)",
}
// A lighter indigo night: moonlit glow top-right, soft periwinkle, a faint warm horizon on the left.
// Still capped so cream text keeps WCAG AA contrast.
const NIGHT: Palette = {
    b0: [0.1, 0.15, 0.33], b1: [0.17, 0.25, 0.46],
    c1: [0.72, 0.82, 1], c2: [0.42, 0.52, 1], c3: [0.96, 0.84, 0.69], s: [0.34, 0.3, 0.1], bc: [0.75, 0.82, 1],
    cap: [0.065, 0.05],
    fallback: "radial-gradient(40% 50% at 85% 4%, rgba(184,209,255,.30), rgba(184,209,255,0) 70%), radial-gradient(30% 40% at 62% 0%, rgba(107,133,255,.26), rgba(107,133,255,0) 70%), linear-gradient(180deg, #2B3F75, #1A2654)",
}

function parseColor(c: any): V3 | null {
    if (!c || typeof c !== "string") return null
    const s = c.trim()
    let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})/i)
    if (m) {
        let h = m[1]
        if (h.length === 3) h = h.split("").map((x) => x + x).join("")
        return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255]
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
function toHsl([r, g, b]: V3): V3 {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2
    if (mx === mn) return [0, 0, l]
    const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn)
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
    return [h / 6, s, l]
}
function fromHsl(h: number, s: number, l: number): V3 {
    const f = (n: number) => {
        const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l)
        return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    }
    return [f(0), f(8), f(4)]
}
const css3 = (v: V3, a = 1) => `rgba(${Math.round(v[0] * 255)},${Math.round(v[1] * 255)},${Math.round(v[2] * 255)},${a})`

// A dark sky in any colour: a deep base of that hue, a glow of the colour itself, a stronger
// saturated glow, and a faint neighbouring hue on the left.
function tinted(rgb: V3): Palette {
    const [h, s0] = toHsl(rgb)
    const s = Math.max(0.35, s0)
    const b0 = fromHsl(h, Math.min(0.62, s), 0.06), b1 = fromHsl(h, Math.min(0.55, s), 0.115)
    const c1 = fromHsl(h, Math.min(0.9, s + 0.1), 0.74), c2 = fromHsl(h, 0.85, 0.58), c3 = fromHsl((h + 0.92) % 1, 0.7, 0.6)
    return {
        b0, b1, c1, c2, c3, s: [0.42, 0.36, 0.12], bc: c1, cap: [0.05, 0.06],
        fallback: `radial-gradient(40% 50% at 85% 4%, ${css3(c1, 0.34)}, ${css3(c1, 0)} 70%), radial-gradient(30% 40% at 62% 0%, ${css3(c2, 0.3)}, ${css3(c2, 0)} 70%), linear-gradient(180deg, ${css3(b1)}, ${css3(b0)})`,
    }
}

// Crisp stars (drawn once per resize at full resolution, so they stay sharp while the soft
// sky underneath is rendered small). Three layers twinkle out of step with CSS opacity only.
function rand(seed: number) {
    let x = seed >>> 0
    return () => {
        x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0
        return x / 4294967296
    }
}
function drawStars(cv: HTMLCanvasElement, layer: number, amount: number) {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = document.documentElement.clientWidth, h = window.innerHeight
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
    const ctx = cv.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const area = w * h
    const r = rand(9001 + layer * 7919)
    const count = Math.round((area / [2600, 9000, 42000][layer]) * amount)
    for (let i = 0; i < count; i++) {
        const x = r() * w
        // fewer stars lower down, like a real sky
        const y = Math.pow(r(), 1.35) * h
        const size = [0.45 + r() * 0.45, 0.8 + r() * 0.5, 1.1 + r() * 0.6][layer]
        const a = [0.35 + r() * 0.35, 0.55 + r() * 0.35, 0.8 + r() * 0.2][layer]
        const tint = r()
        const col = tint < 0.2 ? "255,236,214" : tint < 0.45 ? "206,222,255" : "255,255,255"
        if (layer > 0) {
            const g = ctx.createRadialGradient(x, y, 0, x, y, size * 4)
            g.addColorStop(0, `rgba(${col},${a * 0.5})`)
            g.addColorStop(1, `rgba(${col},0)`)
            ctx.fillStyle = g
            ctx.fillRect(x - size * 4, y - size * 4, size * 8, size * 8)
        }
        ctx.fillStyle = `rgba(${col},${a})`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
        if (layer === 2) {
            ctx.fillStyle = `rgba(${col},${a * 0.35})`
            ctx.fillRect(x - size * 5, y - 0.35, size * 10, 0.7)
            ctx.fillRect(x - 0.35, y - size * 5, 0.7, size * 10)
        }
    }
}

const STAR_CSS = `
.mtbd-stars{position:fixed;inset:0;width:100%;height:100vh;pointer-events:none;transform:translateZ(0)}
.mtbd-s1{animation:mtbdTw 5.6s ease-in-out infinite alternate}
.mtbd-s2{animation:mtbdTw 3.9s ease-in-out -1.7s infinite alternate}
.mtbd-drift{position:fixed;inset:-24px 0 0 0;animation:mtbdDrift 90s ease-in-out infinite alternate;will-change:transform}
@keyframes mtbdTw{from{opacity:1}to{opacity:.35}}
@keyframes mtbdDrift{from{transform:translate3d(0,0,0)}to{transform:translate3d(-18px,12px,0)}}
@media (prefers-reduced-motion: reduce){.mtbd-s1,.mtbd-s2,.mtbd-drift{animation:none}}`

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function Backdrop(props) {
    const ref = useRef<HTMLCanvasElement>(null)
    const starRefs = [useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null)]
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const tint = parseColor(props.sky)
    const pal: Palette = tint ? tinted(tint) : props.look === "night" ? NIGHT : MIDNIGHT
    const stars = Math.max(0, Math.min(1, props.look === "night" ? (props.stars ?? 1) : (props.stars ?? 0) * (props.starsOnMidnight ? 1 : 0)))
    const palKey = JSON.stringify(pal.b0) + JSON.stringify(pal.c1)

    useEffect(() => {
        const canvas = ref.current
        if (!canvas || isCanvas) return
        const gl = canvas.getContext("webgl", { alpha: false, antialias: false }) as WebGLRenderingContext | null
        if (!gl) return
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
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
        gl.useProgram(pr)
        const b = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, b)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
        const la = gl.getAttribLocation(pr, "a")
        gl.enableVertexAttribArray(la)
        gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0)
        const u = (n: string) => gl.getUniformLocation(pr, n)
        const uR = u("R"), uT = u("T")
        gl.uniform3fv(u("B0"), pal.b0)
        gl.uniform3fv(u("B1"), pal.b1)
        gl.uniform3fv(u("C1"), pal.c1)
        gl.uniform3fv(u("C2"), pal.c2)
        gl.uniform3fv(u("C3"), pal.c3)
        gl.uniform3fv(u("S"), pal.s)
        gl.uniform3fv(u("BC"), pal.bc)
        gl.uniform2fv(u("CAP"), pal.cap)
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        // Performance: draw at a third of screen resolution (it's soft noise, CSS scales it up)
        // at a steady ~15fps. It keeps drawing while scrolling (pausing made it visibly freeze
        // and jump whenever the page or header moved). The clock only advances by small steps,
        // so a dropped frame never makes the field leap forward.
        const SCALE = 0.34
        const STEP = 1000 / 15
        let raf = 0
        let last = 0
        let clock = 20
        let visible = true
        const draw = () => {
            const w = Math.max(2, Math.round(document.documentElement.clientWidth * SCALE))
            const h = Math.max(2, Math.round(window.innerHeight * SCALE))
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w
                canvas.height = h
                gl.viewport(0, 0, w, h)
            }
            gl.uniform2f(uR, w, h)
            gl.uniform1f(uT, clock)
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
            canvas.style.opacity = "1"
        }
        const frame = (now: number) => {
            raf = 0
            if (!visible) return
            if (now - last >= STEP) {
                clock += Math.min(0.1, last ? (now - last) / 1000 : 0)
                last = now
                draw()
            }
            if (!reduce) raf = requestAnimationFrame(frame)
        }
        const start = () => {
            if (!raf && visible) {
                last = 0
                raf = requestAnimationFrame(frame)
            }
        }
        const stop = () => {
            cancelAnimationFrame(raf)
            raf = 0
        }
        const onVis = () => {
            visible = document.visibilityState === "visible"
            if (visible) start()
            else stop()
        }
        const onResize = () => {
            if (reduce) draw()
        }
        document.addEventListener("visibilitychange", onVis)
        window.addEventListener("resize", onResize)
        draw()
        start()
        return () => {
            stop()
            document.removeEventListener("visibilitychange", onVis)
            window.removeEventListener("resize", onResize)
        }
    }, [palKey])

    // stars: redrawn only when the window size changes
    useEffect(() => {
        if (isCanvas || stars <= 0) return
        let tm: any = 0
        let lastW = 0
        const paint = () => {
            const w = document.documentElement.clientWidth
            // ignore the phone address bar growing/shrinking (height-only changes)
            if (w === lastW) return
            lastW = w
            starRefs.forEach((r, i) => r.current && drawStars(r.current, i, stars))
        }
        const onResize = () => {
            clearTimeout(tm)
            tm = setTimeout(paint, 200)
        }
        paint()
        window.addEventListener("resize", onResize)
        return () => {
            clearTimeout(tm)
            window.removeEventListener("resize", onResize)
        }
    }, [stars])

    const fixed: any = { position: isCanvas ? "absolute" : "fixed", inset: 0, width: "100%", height: isCanvas ? "100%" : "100vh", pointerEvents: "none", transform: "translateZ(0)", willChange: "transform" }
    return (
        <div aria-hidden="true" style={{ ...props.style, position: "relative", width: "100%", height: "100%", background: pal.fallback, pointerEvents: "none" }}>
            {isCanvas ? null : <canvas ref={ref} style={{ ...fixed, imageRendering: "auto", opacity: 0, transition: "opacity 1.2s ease", display: "block" }} />}
            {!isCanvas && stars > 0 ? (
                <div className="mtbd-drift">
                    <style>{STAR_CSS}</style>
                    <canvas ref={starRefs[0]} className="mtbd-stars" />
                    <canvas ref={starRefs[1]} className="mtbd-stars mtbd-s1" />
                    <canvas ref={starRefs[2]} className="mtbd-stars mtbd-s2" />
                </div>
            ) : null}
            <div style={{ ...fixed, backgroundImage: GRAIN + ", repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 1px, transparent 1px 14px)", opacity: props.grain * 0.32 }} />
            {props.css ? <style>{props.css}</style> : null}
        </div>
    )
}

Backdrop.defaultProps = { grain: 0.55, css: "", look: "midnight", sky: "", stars: 1, starsOnMidnight: false }
addPropertyControls(Backdrop, {
    look: { type: ControlType.Enum, title: "Look", options: ["midnight", "night"], optionTitles: ["Midnight", "Night sky"], defaultValue: "midnight" },
    sky: { type: ControlType.Color, title: "Sky colour", optional: true, description: "Tints the sky in this colour (bind to a CMS colour field). Empty = no tint." },
    stars: { type: ControlType.Number, title: "Stars", min: 0, max: 1, step: 0.05, defaultValue: 1, hidden: (p: any) => p.look !== "night" && !p.starsOnMidnight },
    starsOnMidnight: { type: ControlType.Boolean, title: "Stars on Midnight", defaultValue: false, hidden: (p: any) => p.look === "night" },
    grain: { type: ControlType.Number, title: "Grain", min: 0, max: 1, step: 0.05, defaultValue: 0.55 },
    css: { type: ControlType.String, title: "Page CSS", displayTextArea: true, defaultValue: "" },
})
