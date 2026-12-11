import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Midnight backdrop (draft): a slow, domain-warped noise field with soft sky/blue/amber
// light pools, faint wavy bands, sparse speckles and fine grain, in the spirit of
// pascalstrasche.com's WebGL backdrop. Fixed behind the page. Static gradient on the
// canvas, without WebGL, and for reduced motion (one frame only).

const FS = "precision highp float;uniform vec2 R;uniform float T;\n  vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}\n  float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);\n   vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);\n   vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));\n   vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;\n   vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);\n   vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}\n  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*sn(p);p*=2.03;a*=.5;}return s;}\n  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n  void main(){vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;vec2 p=vec2(uv.x,uv.y*R.y/R.x);float t=T*.06;\n   vec2 w=vec2(fbm(p*1.8+vec2(0.,t)),fbm(p*1.8+vec2(4.3,-t)));vec2 q=p+w*.09;\n   float band=sin((q.y*26.+fbm(q*3.+t)*3.))*.5+.5; band=smoothstep(.92,1.,band);\n   vec3 base=mix(vec3(.043,.075,.169),vec3(.07,.11,.23),smoothstep(1.,0.,uv.y));\n   float sky=exp(-pow(length((q-vec2(.82+.04*sin(t),.02))*vec2(1.,1.2)),2.)/(2.*.13*.13));\n   float blu=exp(-pow(length((q-vec2(.6+.05*cos(t*1.2),.0))*vec2(.8,1.3)),2.)/(2.*.09*.09));\n   float amb=exp(-pow(length((q-vec2(.08,.55+.03*sin(t)))*vec2(1.,.9)),2.)/(2.*.16*.16));\n   vec3 c=base+vec3(.36,.75,.87)*sky*.42+vec3(.30,.49,1.)*blu*.38+vec3(.85,.47,.02)*amb*.10;\n   c+=vec3(.55,.68,1.)*band*.035;\n   vec2 g=q*90.;vec2 cell=floor(g);float sp=hs(cell);float d=length(fract(g)-.5);\n   c+=vec3(.7,.8,1.)*step(.985,sp)*smoothstep(.35,0.,d)*(.18+.12*sin(T*.7+sp*40.))*(sky+blu+.25);\n   c+=(hs(gl_FragCoord.xy+fract(T))-.5)*.035;\n   gl_FragColor=vec4(c,1.);}"

const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")"

const FALLBACK = "radial-gradient(40% 50% at 85% 4%, rgba(91,192,222,.38), rgba(91,192,222,0) 70%), radial-gradient(30% 40% at 62% 0%, rgba(77,124,255,.32), rgba(77,124,255,0) 70%), radial-gradient(40% 40% at 6% 60%, rgba(217,119,6,.10), rgba(217,119,6,0) 70%), linear-gradient(180deg, #0B132B, #111d3b)"

export default function Backdrop(props) {
    const ref = useRef<HTMLCanvasElement>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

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
        gl.attachShader(pr, sh(gl."precision highp float;uniform vec2 R;uniform float T;\n  vec3 pm(vec3 x){return mod(((x*34.)+1.)*x,289.);}\n  float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);\n   vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);\n   vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));\n   vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;\n   vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);\n   vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}\n  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*sn(p);p*=2.03;a*=.5;}return s;}\n  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n  void main(){vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;vec2 p=vec2(uv.x,uv.y*R.y/R.x);float t=T*.06;\n   vec2 w=vec2(fbm(p*1.8+vec2(0.,t)),fbm(p*1.8+vec2(4.3,-t)));vec2 q=p+w*.09;\n   float band=sin((q.y*26.+fbm(q*3.+t)*3.))*.5+.5; band=smoothstep(.92,1.,band);\n   vec3 base=mix(vec3(.043,.075,.169),vec3(.07,.11,.23),smoothstep(1.,0.,uv.y));\n   float sky=exp(-pow(length((q-vec2(.82+.04*sin(t),.02))*vec2(1.,1.2)),2.)/(2.*.13*.13));\n   float blu=exp(-pow(length((q-vec2(.6+.05*cos(t*1.2),.0))*vec2(.8,1.3)),2.)/(2.*.09*.09));\n   float amb=exp(-pow(length((q-vec2(.08,.55+.03*sin(t)))*vec2(1.,.9)),2.)/(2.*.16*.16));\n   vec3 c=base+vec3(.36,.75,.87)*sky*.42+vec3(.30,.49,1.)*blu*.38+vec3(.85,.47,.02)*amb*.10;\n   c+=vec3(.55,.68,1.)*band*.035;\n   vec2 g=q*90.;vec2 cell=floor(g);float sp=hs(cell);float d=length(fract(g)-.5);\n   c+=vec3(.7,.8,1.)*step(.985,sp)*smoothstep(.35,0.,d)*(.18+.12*sin(T*.7+sp*40.))*(sky+blu+.25);\n   c+=(hs(gl_FragCoord.xy+fract(T))-.5)*.035;\n   gl_FragColor=vec4(c,1.);}"MENT_SHADER, FS))
        gl.linkProgram(pr)
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
        gl.useProgram(pr)
        const b = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, b)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
        const la = gl.getAttribLocation(pr, "a")
        gl.enableVertexAttribArray(la)
        gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0)
        const uR = gl.getUniformLocation(pr, "R")
        const uT = gl.getUniformLocation(pr, "T")
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const t0 = performance.now()
        let raf = 0
        let visible = true
        const frame = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
            const w = Math.round(window.innerWidth * dpr * 0.75)
            const h = Math.round(window.innerHeight * dpr * 0.75)
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w
                canvas.height = h
                gl.viewport(0, 0, w, h)
            }
            gl.uniform2f(uR, w, h)
            gl.uniform1f(uT, (performance.now() - t0) / 1000 + 20)
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
            canvas.style.opacity = "1"
            if (!reduce && visible) raf = requestAnimationFrame(frame)
        }
        const onVis = () => {
            visible = document.visibilityState === "visible"
            cancelAnimationFrame(raf)
            if (visible) raf = requestAnimationFrame(frame)
        }
        document.addEventListener("visibilitychange", onVis)
        raf = requestAnimationFrame(frame)
        return () => {
            cancelAnimationFrame(raf)
            document.removeEventListener("visibilitychange", onVis)
        }
    }, [])

    const fixed: any = { position: isCanvas ? "absolute" : "fixed", inset: 0, width: "100%", height: isCanvas ? "100%" : "100vh", pointerEvents: "none" }
    return (
        <div aria-hidden="true" style={{ ...props.style, position: "relative", width: "100%", height: "100%", background: FALLBACK, pointerEvents: "none" }}>
            {isCanvas ? null : <canvas ref={ref} style={{ ...fixed, opacity: 0, transition: "opacity 1.2s ease", display: "block" }} />}
            <div style={{ ...fixed, backgroundImage: GRAIN + ", repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 1px, transparent 1px 14px)", mixBlendMode: "overlay", opacity: props.grain }} />
            {props.css ? <style>{props.css}</style> : null}
        </div>
    )
}

Backdrop.defaultProps = { grain: 0.55, css: "" }
addPropertyControls(Backdrop, {
    grain: { type: ControlType.Number, title: "Grain", min: 0, max: 1, step: 0.05, defaultValue: 0.55 },
    css: { type: ControlType.String, title: "Page CSS", displayTextArea: true, defaultValue: "" },
})
