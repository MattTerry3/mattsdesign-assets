    const marker = <div style={{ ...style, width: 1, height: 1 }} aria-hidden="true" />
    if (onCanvas || phase === "off" || typeof document === "undefined") return marker
    const p = {
        paper: props.paper, ink: props.ink, slate: props.slate, swash: props.swash,
        line: props.line || "#5BC0DE", min: Math.max(0.6, minSeconds || 1.6),
    }
    return (
        <>
            {marker}
            {createPortal(
                <div data-intro-host="" className={"mti" + (phase === "ready" ? " ready" : "") + (go ? " go" : "") + (phase === "out" ? " out" : "")} role="status" aria-label="Loading Matt's portfolio">
                    <style>{css(p)}</style>
                    <div className="mti-frost" aria-hidden="true" />
                    <div className="mti-veil" aria-hidden="true" />
                    <div className="mti-content">
                        {props.model && (
                            <div className="mti-matt" aria-hidden="true">
                                <MattModel model={props.model} fallback={props.fallback} compact={true} forceScene="wave" intro={false} style={{ width: "100%", height: "100%" }} />
                            </div>
                        )}
                        <div className="mti-logo">
                            {title}
                            <svg viewBox="0 0 120 16" fill="none" aria-hidden="true" preserveAspectRatio="none">
                                <path d="M3 12 C 35 4, 75 2, 117 6" stroke={p.swash} strokeWidth="4" strokeLinecap="round" />
                            </svg>
                        </div>
                        <div className="mti-sub">{subtitle}</div>
                        <div className="mti-line" aria-hidden="true"><div className="mti-fill" /></div>
                    </div>
                </div>,
                document.body
            )}
        </>
    )
}
