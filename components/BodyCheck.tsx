"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { durations, parts, strokePart, strokeText, type Part } from "@/lib/check";
import { moves } from "@/lib/moves";
import { Mover } from "./Mover";

type Answers = { part?: Part; time?: (typeof durations)[number]["id"]; flag?: boolean };

export function BodyCheck() {
  const [a, setA] = useState<Answers>({});
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const step = !a.part ? 0 : !a.time ? 1 : a.flag === undefined ? 2 : 3;
  const go = (next: Answers) => { moved.current = true; setA(next); };

  // Move focus to each new question; on phones this also brings it into view.
  useEffect(() => {
    if (!moved.current) return;
    const t = setTimeout(() => {
      heading.current?.focus({ preventScroll: true });
      if (innerWidth <= 900) panel.current?.scrollIntoView({ block: step ? "start" : "nearest", behavior: "smooth" });
    }, 260);
    return () => clearTimeout(t);
  }, [step, a.part]);

  const p = a.part;
  const result = p === strokePart ? strokeText : durations.find((d) => d.id === a.time);

  return (
    <div className="check">
      <div className="body-map">
        <svg viewBox="0 0 300 620" aria-hidden="true">
          <g className="bm">
            <circle cx="150" cy="56" r="39" /><path className="bm-n" d="M150 90V130" />
            <path d="M96 134Q150 116 204 134Q222 142 214 176L200 250Q196 282 204 330Q206 352 184 352H116Q94 352 96 330Q104 282 100 250L86 176Q78 142 96 134Z" />
            <path className="bm-a" d="M94 156L72 250L60 338M206 156L228 250L240 338" />
            <path className="bm-l" d="M124 340L120 452L118 572M176 340L180 452L182 572" /><path className="bm-f" d="M118 582L108 594M182 582L192 594" />
          </g>
          {p && p !== strokePart && <g key={p.id}><circle className="bm-wave" cx={p.x} cy={p.y} r="24" /><circle className="bm-wave two" cx={p.x} cy={p.y} r="24" /></g>}
        </svg>
        {parts.map((x) => (
          <button key={x.id} className={`spot ${x.side}`} style={{ left: `${x.x / 3}%`, top: `${x.y / 6.2}%` }}
            aria-pressed={p?.id === x.id} onClick={() => go({ part: x })}><i /><span>{x.label}</span></button>
        ))}
      </div>

      <div ref={panel} className="check-panel">
        <div className="check-steps" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} data-on={step >= n} />)}</div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${step}-${p?.id}`} initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.24 }}>
            {step === 0 && <>
              <h3 ref={heading} tabIndex={-1}>Tap the place on the body</h3>
              <p>Two quick questions, then we show you what usually helps and when to see someone. Nothing you choose is saved or sent.</p>
              <button className="btn ghost" onClick={() => go({ part: strokePart, time: "weeks" })}>I am recovering from a stroke</button>
            </>}
            {step === 1 && <>
              <h3 ref={heading} tabIndex={-1}>{p!.label}: how long has it hurt?</h3>
              <div className="choices">{durations.map((d) => <button key={d.id} onClick={() => go({ ...a, time: d.id })}>{d.label}</button>)}</div>
            </>}
            {step === 2 && <>
              <h3 ref={heading} tabIndex={-1}>Do you have any of these?</h3>
              <p className="flag">{p!.flag}.</p>
              <div className="choices two"><button onClick={() => go({ ...a, flag: false })}>No, none of these</button><button onClick={() => go({ ...a, flag: true })}>Yes</button></div>
            </>}
            {step === 3 && a.flag && <>
              <h3 ref={heading} tabIndex={-1}>Please see a doctor first</h3>
              <p>{p!.urgent ? "This can be an emergency. Call 108 or go to the nearest hospital now." : "These signs need a medical check today, before any exercise or physiotherapy."} Come to us once a doctor has cleared you.</p>
              <a className="btn" href="tel:108">Call 108</a>
            </>}
            {step === 3 && !a.flag && <div className="check-result">
              <div>
                <h3 ref={heading} tabIndex={-1}>{result!.title}</h3>
                <p>{result!.text}</p><p><strong>Meanwhile:</strong> {p!.tip}</p>
                <div className="row"><Link className="btn" href={`/contact?service=${p!.topic}#book`}>Book a visit</Link>
                  <Link className="btn ghost" href={`/services#${p!.topic}`}>Learn more</Link></div>
              </div>
              <Mover move={moves[p!.move]} />
            </div>}
          </motion.div>
        </AnimatePresence>
        {step > 0 && <button className="again" onClick={() => go({})}>Start again</button>}
        <p className="fine">This is general guidance and not a diagnosis.</p>
      </div>
    </div>
  );
}
