"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { moves } from "@/lib/moves";
import { Mover } from "./Mover";

const READY = 5, WORK = 40;
const list = [
  { move: moves.neck, cue: "Sit tall. Lower your chin slowly, then look ahead again." },
  { move: moves.raise, cue: "Lift both arms as high as is comfortable. Breathe in on the way up." },
  { move: moves.knee, cue: "Sit back. Straighten one knee, hold for a moment, then lower. Change legs halfway." },
  { move: moves.sitStand, cue: "Lean forward and stand up. Sit down slowly. Use your hands if you need to." },
  { move: moves.march, cue: "Stand near a wall. Lift your knees one at a time, at an easy pace." },
];
const KEY = "joy-routine-days";
const readDays = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; } };

export function Routine() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0); // seconds into this exercise, including the get-ready count
  const [run, setRun] = useState(false);
  const [done, setDone] = useState(false);
  const [voice, setVoice] = useState(false);
  const [days, setDays] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const item = list[i], ready = t < READY, left = ready ? READY - t : READY + WORK - t;

  useEffect(() => { setDays(readDays().length); return () => window.speechSynthesis?.cancel(); }, []);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((v) => v + 1), 1000);
    const hide = () => document.hidden && setRun(false);
    document.addEventListener("visibilitychange", hide);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", hide); };
  }, [run]);
  useEffect(() => { if (t >= READY + WORK) next(); });
  useEffect(() => {
    window.speechSynthesis?.cancel();
    if (!voice || !run) return;
    const say = new SpeechSynthesisUtterance(`${item.move.name}. ${item.cue}`);
    say.lang = "en-IN"; say.rate = 0.92;
    window.speechSynthesis?.speak(say);
  }, [voice, run, i, item]);

  const next = () => {
    if (i < list.length - 1) { setI(i + 1); setT(0); return; }
    setRun(false); setDone(true); setT(0);
    const today = new Date().toLocaleDateString("en-CA"), all = [...new Set([...readDays(), today])];
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* private mode: the count is just not kept */ }
    setDays(all.length);
  };
  const start = () => { setDone(false); setI(0); setT(0); setRun(true); };
  const began = run || t > 0 || i > 0;

  return (
    <div ref={box} className="routine">
      <div className="rt-stage">
        <Mover move={item.move} />
        <div className="rt-clock" data-ready={ready} role="timer" aria-label={`${left} seconds left`}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" /><circle className="on" cx="50" cy="50" r="44" pathLength={1} style={{ strokeDashoffset: ready ? 0 : 1 - (left - 1) / WORK }} /></svg>
          <b>{left}</b>
        </div>
      </div>
      <div className="rt-side">
        <div className="rt-bars" aria-hidden="true">{list.map((x, k) => <i key={x.move.id}><b style={{ transform: `scaleX(${done || k < i ? 1 : k > i ? 0 : Math.max(0, t - READY) / WORK})` }} /></i>)}</div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={done ? "done" : i} className="rt-text" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
            {done ? <><h3>Well done. That is your body looked after for today.</h3><p>You have finished this session on {days} {days === 1 ? "day" : "days"}. Come back tomorrow and make it {days + 1}.</p></>
              : <><p className="rt-count">{ready && run ? "Get ready" : `Exercise ${i + 1} of ${list.length}`}</p><h3>{item.move.name}</h3><p>{item.cue}</p></>}
          </motion.div>
        </AnimatePresence>
        <div className="row">
          {!began || done ? <button className="btn" onClick={start}>{done ? "Do it again" : "Start the 4 minutes"}</button>
            : <><button className="btn" onClick={() => setRun(!run)}>{run ? "Pause" : "Continue"}</button><button className="btn ghost" onClick={next}>Next</button></>}
          <button className="btn ghost" aria-pressed={voice} onClick={() => setVoice(!voice)}>{voice ? "Voice is on" : "Turn on voice"}</button>
        </div>
        <p className="fine">Keep a sturdy chair nearby. Stop if you feel sharp pain, dizziness or tightness in the chest. After surgery or a stroke, ask us before you try this.</p>
      </div>
    </div>
  );
}
