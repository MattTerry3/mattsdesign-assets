import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Item = { label: string; detail?: string; target: string }

const DEFAULT_ITEMS: Item[] = [
    { label: "Overview", detail: "Role, timeline and tools", target: "overview" },
    { label: "01 / Intro", detail: "The problem", target: "intro" },
    { label: "02 / Verse 1", detail: "Research and discovery", target: "verse-1" },
    { label: "03 / Verse 2", detail: "Design process", target: "verse-2" },
    { label: "04 / Chorus", detail: "Solution and outcomes", target: "chorus" },
    { label: "05 / Bridge", detail: "Challenges", target: "bridge" },
    { label: "06 / Outro", detail: "Key learnings", target: "outro" },
]

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

/**
 * Sticky "Jump to section" bar for case studies. Expands into a list of
 * sections, tracks the section being read and hides at the end of the story.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function JumpToSection(props) {
    const {
        items = DEFAULT_ITEMS,
        title = "Jump to section",
        topLabel = "Back to the top",
        hideAtId = "more-work",
        bar = "rgba(11, 19, 43, 0.62)",
        barText = "#FBF3E8",
        panel = "rgba(11, 19, 43, 0.86)",
        ink = "#FBF3E8",
        accent = "#5BC0DE",
        font = '"Mona Sans", sans-serif',
        style,
    } = props
    const list: Item[] = items && items.length ? items : DEFAULT_ITEMS
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [open, setOpen] = React.useState(false)
    const [active, setActive] = React.useState(-1)
    const [progress, setProgress] = React.useState(0)
    const [hidden, setHidden] = React.useState(false)
    const [reduce, setReduce] = React.useState(false)
    const rootRef = React.useRef<HTMLDivElement>(null)
    const btnRef = React.useRef<HTMLButtonElement>(null)
    const uid = React.useId().replace(/:/g, "")
    const panelId = "mtj-panel-" + uid

    React.useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const onMq = () => setReduce(mq.matches)
        onMq()
        mq.addEventListener && mq.addEventListener("change", onMq)
        // Keep focused elements clear of the fixed nav and this bar (WCAG 2.4.11)
        const html = document.documentElement
        const prevB = html.style.scrollPaddingBottom
        const prevT = html.style.scrollPaddingTop
        html.style.scrollPaddingBottom = "120px"
        html.style.scrollPaddingTop = "110px"
        let raf = 0
        const measure = () => {
            raf = 0
            const vh = window.innerHeight
            let idx = -1
            list.forEach((it, i) => {
                const el = document.getElementById(it.target)
                if (el && el.getBoundingClientRect().top < vh * 0.4) idx = i
            })
            setActive(idx)
            const first = document.getElementById(list[0] && list[0].target)
            const end = hideAtId ? document.getElementById(hideAtId) : null
            const startY = first ? first.getBoundingClientRect().top + window.scrollY : 0
            const endY = end
                ? end.getBoundingClientRect().top + window.scrollY - vh
                : html.scrollHeight - vh
            const p = endY > startY ? (window.scrollY - startY) / (endY - startY) : 0
            setProgress(Math.max(0, Math.min(1, p)))
            // stay tucked away on the hero (so it never covers the title), and near the end
            setHidden((end ? end.getBoundingClientRect().top < vh - 40 : false) || window.scrollY < Math.min(vh * 0.45, 380))
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(measure)
        }
        measure()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            mq.removeEventListener && mq.removeEventListener("change", onMq)
            if (raf) cancelAnimationFrame(raf)
            html.style.scrollPaddingBottom = prevB
            html.style.scrollPaddingTop = prevT
        }
    }, [isCanvas, hideAtId, JSON.stringify(list.map((i) => i.target))])

    React.useEffect(() => {
        if (hidden) setOpen(false)
    }, [hidden])

    React.useEffect(() => {
        if (!open || typeof document === "undefined") return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false)
                btnRef.current && btnRef.current.focus()
            }
        }
        const onDown = (e: PointerEvent) => {
            if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("keydown", onKey)
        document.addEventListener("pointerdown", onDown)
        return () => {
            document.removeEventListener("keydown", onKey)
            document.removeEventListener("pointerdown", onDown)
        }
    }, [open])

    const go = (e: React.MouseEvent, target: string | null) => {
        e.preventDefault()
        setOpen(false)
        const behavior: ScrollBehavior = reduce ? "auto" : "smooth"
        const el = target ? document.getElementById(target) : null
        if (!el) {
            window.scrollTo({ top: 0, behavior })
            history.replaceState(null, "", location.pathname + location.search)
            return
        }
        el.scrollIntoView({ behavior, block: "start" })
        if (!el.hasAttribute("tabindex")) {
            el.setAttribute("tabindex", "-1")
            el.style.outline = "none"
        }
        el.focus({ preventScroll: true })
        history.replaceState(null, "", "#" + target)
    }

    const current = active >= 0 ? list[active] : null
    const t = (v: string) => (reduce ? "none" : v)
    const css = [
        "." + "mtj-" + uid + " a:focus-visible, ." + "mtj-" + uid + " button:focus-visible{outline:3px solid " + accent + ";outline-offset:3px}",
        "." + "mtj-" + uid + " a:hover .mtj-label{text-decoration:underline;text-underline-offset:4px}",
        "." + "mtj-" + uid + " a{-webkit-tap-highlight-color:transparent}",
    ].join("")

    // on the canvas keep it tiny so it never covers the layers underneath (it is a fixed bar on the live site)
    if (isCanvas && !(props as any).showOnCanvas) return <div aria-hidden="true" style={{ ...style, width: "100%", height: 1, pointerEvents: "none" }} />

    return (
        <div
            ref={rootRef}
            className={"mtj-" + uid}
            style={{
                ...style,
                position: "relative",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                padding: "0 12px env(safe-area-inset-bottom, 0px)",
                boxSizing: "border-box",
                fontFamily: font,
                pointerEvents: "none",
            }}
        >
            <style>{css}</style>
            <div
                aria-hidden={hidden || undefined}
                style={{
                    position: "relative",
                    width: "100%",
                    maxWidth: 640,
                    pointerEvents: hidden ? "none" : "auto",
                    transform: hidden ? "translateY(160%)" : "translateY(0)",
                    opacity: hidden ? 0 : 1,
                    visibility: hidden ? "hidden" : "visible",
                    transition: t(
                        "transform 0.6s " + EASE + ", opacity 0.4s " + EASE + ", visibility 0s linear " + (hidden ? "0.6s" : "0s")
                    ),
                }}
            >
                <nav
                    id={panelId}
                    aria-label="Case study sections"
                    style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: "calc(100% + 10px)",
                        background: "linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)), " + panel,
                        WebkitBackdropFilter: "blur(16px) saturate(140%)",
                        backdropFilter: "blur(16px) saturate(140%)",
                        color: ink,
                        borderRadius: 20,
                        border: "1px solid rgba(255,255,255,0.14)",
                        boxShadow: "0 18px 40px -12px rgba(3,6,18,0.6)",
                        padding: "8px",
                        maxHeight: "min(560px, calc(100dvh - 260px))",
                        overscrollBehavior: "contain",
                        overflowY: "auto",
                        transformOrigin: "50% 100%",
                        transform: open ? "translateY(0) scale(1)" : "translateY(12px) scale(0.97)",
                        opacity: open ? 1 : 0,
                        visibility: open ? "visible" : "hidden",
                        transition: t(
                            "transform 0.45s " + EASE + ", opacity 0.3s " + EASE + ", visibility 0s linear " + (open ? "0s" : "0.45s")
                        ),
                    }}
                >
                    <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                        {list.map((it, i) => {
                            const isCur = i === active
                            return (
                                <li key={it.target + i} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                                    <a
                                        href={"#" + it.target}
                                        onClick={(e) => go(e, it.target)}
                                        aria-current={isCur ? "location" : undefined}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 14,
                                            minHeight: 52,
                                            padding: "10px 16px",
                                            borderRadius: 16,
                                            color: ink,
                                            textDecoration: "none",
                                            background: isCur ? "rgba(255,255,255,0.08)" : "transparent",
                                        }}
                                    >
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                width: 10,
                                                height: 10,
                                                borderRadius: 999,
                                                flex: "none",
                                                background: isCur ? accent : "transparent",
                                                border: "2px solid " + (isCur ? accent : "rgba(251,243,232,0.35)"),
                                            }}
                                        />
                                        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                            <span className="mtj-label" style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.25 }}>
                                                {it.label}
                                            </span>
                                            {it.detail ? (
                                                <span style={{ fontSize: 14, lineHeight: 1.3, color: "#C9D2E3" }}>{it.detail}</span>
                                            ) : null}
                                        </span>
                                    </a>
                                </li>
                            )
                        })}
                        <li>
                            <a
                                href="#top"
                                onClick={(e) => go(e, null)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 14,
                                    minHeight: 52,
                                    padding: "10px 16px",
                                    borderRadius: 16,
                                    color: ink,
                                    textDecoration: "none",
                                }}
                            >
                                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 20V4M5 11l7-7 7 7" />
                                </svg>
                                <span className="mtj-label" style={{ fontSize: 18, fontWeight: 600 }}>{topLabel}</span>
                            </a>
                        </li>
                    </ul>
                </nav>
                <button
                    ref={btnRef}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((o) => !o)}
                    style={{
                        position: "relative",
                        width: "100%",
                        minHeight: 58,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        padding: "12px 18px 11px 22px",
                        borderRadius: 20,
                        overflow: "hidden",
                        border: "1px solid rgba(255,255,255,0.14)",
                        background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)), " + bar,
                        WebkitBackdropFilter: "blur(12px) saturate(140%)",
                        backdropFilter: "blur(12px) saturate(140%)",
                        color: barText,
                        fontFamily: font,
                        cursor: "pointer",
                        boxShadow: "0 14px 32px -14px rgba(3,6,18,0.7)",
                        textAlign: "left",
                    }}
                >
                    <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <span style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.2 }}>{title}</span>
                        <span style={{ fontSize: 13, lineHeight: 1.2, color: "#C9D2E3" }} aria-live="off">
                            {current ? "Now reading: " + current.label : "Tap to see every section"}
                        </span>
                    </span>
                    <svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ flex: "none", transform: open ? "rotate(180deg)" : "none", transition: t("transform 0.45s " + EASE) }}
                    >
                        <path d="M5 15l7-7 7 7" />
                    </svg>
                    <span
                        aria-hidden="true"
                        style={{ position: "absolute", left: 0, right: 0, top: 0, height: 2, background: "rgba(251,243,232,0.10)", overflow: "hidden" }}
                    >
                        <span
                            style={{
                                display: "block",
                                height: "100%",
                                width: "100%",
                                background: accent,
                                transformOrigin: "0 50%",
                                transform: "scaleX(" + progress + ")",
                                transition: t("transform 0.2s linear"),
                            }}
                        />
                    </span>
                </button>
            </div>
        </div>
    )
}

addPropertyControls(JumpToSection, {
    showOnCanvas: { type: ControlType.Boolean, title: "Show on canvas", defaultValue: false },
    title: { type: ControlType.String, title: "Title", defaultValue: "Jump to section" },
    items: {
        type: ControlType.Array,
        title: "Sections",
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String, title: "Label" },
                detail: { type: ControlType.String, title: "Detail" },
                target: { type: ControlType.String, title: "Section ID" },
            },
        },
        defaultValue: DEFAULT_ITEMS,
    },
    topLabel: { type: ControlType.String, title: "Top label", defaultValue: "Back to the top" },
    hideAtId: { type: ControlType.String, title: "Hide at ID", defaultValue: "more-work" },
    bar: { type: ControlType.Color, title: "Bar", defaultValue: "rgba(11, 19, 43, 0.62)" },
    barText: { type: ControlType.Color, title: "Bar text", defaultValue: "#FBF3E8" },
    panel: { type: ControlType.Color, title: "Panel", defaultValue: "rgba(11, 19, 43, 0.86)" },
    ink: { type: ControlType.Color, title: "Ink", defaultValue: "#FBF3E8" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#5BC0DE" },
    font: { type: ControlType.String, title: "Font", defaultValue: '"Mona Sans", sans-serif' },
})
