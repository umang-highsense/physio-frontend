"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { conditions, opening } from "@/lib/conditions";
import { moves } from "@/lib/moves";
import { Mover } from "./Mover";
import { ease } from "./ui";

export function ConditionExplorer() {
  const [i, setI] = useState(() => Math.max(0, conditions.findIndex((x) => x.id === opening.id)));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = conditions[i];

  // Links such as /physiotherapy#knee open that condition.
  useLayoutEffect(() => {
    opening.id = "";
    const read = () => {
      const k = conditions.findIndex((x) => `#${x.id}` === location.hash);
      if (k >= 0) { setI(k); document.getElementById("explorer")?.scrollIntoView({ behavior: "instant" }); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  // On phones the tabs scroll sideways; keep the chosen one in view without moving the page.
  useEffect(() => {
    const tab = tabs.current[i], list = tab?.parentElement;
    if (tab && list) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const select = (k: number) => { setI(k); history.replaceState(history.state, "", `#${conditions[k].id}`); };
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const k = (i + step + conditions.length) % conditions.length;
    select(k); tabs.current[k]?.focus();
  };

  return (
    <div id="explorer" className="explorer">
      <div className="ex-tabs" role="tablist" aria-label="Conditions" onKeyDown={onKey}>
        {conditions.map((x, k) => (
          <button key={x.id} ref={(el) => { tabs.current[k] = el; }} id={`tab-${x.id}`} role="tab" aria-selected={k === i}
            aria-controls="ex-panel" tabIndex={k === i ? 0 : -1} onClick={() => select(k)}>
            {k === i && <motion.span layoutId="ex-active" className="ex-active" />}
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <div id="ex-panel" className="ex-panel" role="tabpanel" aria-labelledby={`tab-${c.id}`}>
        <div className="ex-visual">
          <div className="ex-photo">
            <AnimatePresence initial={false}>
              <motion.div key={c.id} className="photo-in" initial={{ clipPath: "inset(0% 100% 0% 0%)", zIndex: 1 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }} exit={{ opacity: 0.99, zIndex: 0 }} transition={{ duration: 0.7, ease }}>
                <ViewTransition name={`cond-${c.id}`} share="morph" default="none">
                  <Image src={c.photo} alt={c.alt} fill sizes="(max-width: 900px) 100vw, 420px" placeholder="blur" />
                </ViewTransition>
              </motion.div>
            </AnimatePresence>
          </div>
          <Mover move={moves[c.move]} />
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.id} className="ex-text" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
            <h3>{c.name}</h3>
            <h4>How it feels</h4><p>{c.feels}</p>
            <h4>Why it happens</h4><p>{c.why}</p>
            <h4>What we work on</h4>
            <ul>{c.help.map((h) => <li key={h}>{h}</li>)}</ul>
            <Link className="btn" href={`/contact?for=${c.id}`}>Ask about this</Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
