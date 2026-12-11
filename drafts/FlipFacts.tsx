import { useState } from "react"
import { addPropertyControls, ControlType } from "framer"

// Fun facts as question cards. Hover (mouse) or tap/Enter flips a card to show the answer.
// Reduced motion: the answer fades in instead of flipping.

const FACTS = [
    { q: "What do I build when I'm not designing?", a: "Games. Alongside UX I'm a game developer, and designing play teaches me a lot about feedback, flow and fun.", c: "#5BC0DE", ink: "#0B132B" },
    { q: "What did I study at university?", a: "Music Business and Production at the University of Kent, as a scholar.", c: "#5BC0DE", ink: "#0B132B" },
    { q: "Where in the USA did I study?", a: "Nashville. I spent time at Belmont University and made the Dean's List.", c: "#D97706", ink: "#0B132B" },
    { q: "Where did my UX career really start?", a: "On the branch floor. Three and a half years helping customers face to face, the best user research training there is.", c: "#D97706", ink: "#0B132B" },
    { q: "What am I certified in?", a: "I'm a DAC certified accessibility champion, and I push for inclusive design in every project.", c: "#F4D6B0", ink: "#0B132B" },
    { q: "What do I build with AI?", a: "AI tools that turn designs into coded prototypes, so teams can test ideas faster.", c: "#F4D6B0", ink: "#0B132B" },
    { q: "Which instrument do I play?", a: "Drums. Keeping time in a band is a lot like keeping a project on track: structure, listening, and knowing when to improvise.", c: "#4D7CFF", ink: "#FFFFFF" },
    { q: "Where am I from?", a: "Essex, born and based.", c: "#4D7CFF", ink: "#FFFFFF" },
]

const CSS = [
    ".mff{--ease:cubic-bezier(.16,1,.3,1);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;width:100%;font-family:'Mona Sans',sans-serif}",
    "@media (max-width:1100px){.mff{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:560px){.mff{grid-template-columns:1fr}}",
    ".mff-card{position:relative;min-height:280px;perspective:1200px;border:0;padding:0;background:none;text-align:left;cursor:pointer;font:inherit;color:inherit}",
    ".mff-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s var(--ease)}",
    ".mff-card.on .mff-in{transform:rotateY(180deg)}",
    "@media (hover:hover){.mff-card:hover .mff-in{transform:rotateY(180deg)}}",
    ".mff-face{position:absolute;inset:0;border-radius:28px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;backface-visibility:hidden;-webkit-backface-visibility:hidden}",
    ".mff-front{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 45%),var(--c);color:var(--ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 22px 50px -24px rgba(0,0,0,.6)}",
    ".mff-back{transform:rotateY(180deg);color:#FBF3E8;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.04));-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 22px 50px -24px rgba(0,0,0,.6)}",
    ".mff-n{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.75}",
    ".mff-q{font-family:'Anton','Anton Placeholder',sans-serif;text-transform:uppercase;font-size:30px;line-height:1.02;margin:0}",
    ".mff-hint{font-size:13px;font-weight:600;opacity:.75}",
    ".mff-a{font-size:17px;line-height:1.5;margin:0}",
    ".mff-card:focus-visible{outline:3px solid #5BC0DE;outline-offset:4px;border-radius:30px}",
    "@media (prefers-reduced-motion: reduce){.mff-in{transition:none}.mff-card.on .mff-in,.mff-card:hover .mff-in{transform:none}.mff-back{transform:none;opacity:0;transition:opacity .3s}.mff-card.on .mff-back{opacity:1}.mff-card.on .mff-front{opacity:0}}",
].join("\n")

export default function FlipFacts(props) {
    const [on, setOn] = useState<Record<number, boolean>>({})
    return (
        <div className="mff" style={props.style}>
            <style>{CSS}</style>
            {FACTS.map((f, i) => (
                <button
                    key={i}
                    className={"mff-card" + (on[i] ? " on" : "")}
                    aria-pressed={!!on[i]}
                    aria-label={f.q + (on[i] ? " Answer: " + f.a : " Show the answer")}
                    onClick={() => setOn((s) => Object.assign({}, s, { [i]: !s[i] }))}
                    style={{ ["--c" as any]: f.c, ["--ink" as any]: f.ink }}
                >
                    <span className="mff-in" aria-hidden="true">
                        <span className="mff-face mff-front">
                            <span className="mff-n">Question {String(i + 1).padStart(2, "0")}</span>
                            <span className="mff-q">{f.q}</span>
                            <span className="mff-hint">Tap to find out</span>
                        </span>
                        <span className="mff-face mff-back">
                            <span className="mff-n">Answer</span>
                            <span className="mff-a">{f.a}</span>
                            <span className="mff-hint">Tap to flip back</span>
                        </span>
                    </span>
                </button>
            ))}
        </div>
    )
}

addPropertyControls(FlipFacts, {})
