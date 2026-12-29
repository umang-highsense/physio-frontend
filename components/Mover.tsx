"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import type { Move, Pose } from "@/lib/moves";

const L = { shin: 92, thigh: 92, torso: 108, neck: 50, upper: 60, fore: 58 };
const GROUND = 402;
type P = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
const up = (p: P, len: number, deg: number): P => ({ x: p.x + len * Math.sin(rad(deg)), y: p.y - len * Math.cos(rad(deg)) });
const down = (p: P, len: number, deg: number): P => ({ x: p.x + len * Math.sin(rad(deg)), y: p.y + len * Math.cos(rad(deg)) });
const n = (v: number) => v.toFixed(1);
const line = (...pts: P[]) => "M" + pts.map((p) => `${n(p.x)} ${n(p.y)}`).join("L");

/** Turns a pose into SVG geometry, building upward from the planted foot. */
function solve(pose: Pose, move: Move, ankleX: number) {
  const ankle = { x: ankleX, y: GROUND - 10 };
  const knee = up(ankle, L.shin, pose.shin);
  const hip = up(knee, L.thigh, pose.thigh);
  const chest = up(hip, L.torso, pose.torso);
  const head = up(chest, L.neck, pose.head);
  const kneeF = down(hip, L.thigh, pose.thighF);
  const ankleF = down(kneeF, L.shin, pose.shinF);
  const arm = (u: number, f: number) => { const e = down(chest, L.upper, u); return line(chest, e, down(e, L.fore, f)); };
  const foot = (p: P, tilt: number) => line(p, { x: p.x + 24 * Math.cos(rad(tilt)), y: p.y - 24 * Math.sin(rad(tilt)) });

  // Each joint is measured between a start and an end direction (screen degrees, 0 = right, clockwise).
  const D = (deg: number) => 90 - deg; // "down" angle to screen angle
  const U = (deg: number) => deg - 90; // "up" angle to screen angle
  const [at, a0, a1] = ({
    shoulder: [chest, U(pose.torso) + 180, D(pose.upperA)],
    knee: [kneeF, D(pose.thighF), D(pose.shinF)],
    hip: [hip, D(pose.thighF) + 180, U(pose.torso)],
    neck: [chest, U(pose.torso), U(pose.head)],
  } as const)[move.joint];
  let sweep = (((a1 - a0) % 360) + 540) % 360 - 180;
  if (move.joint === "shoulder" && sweep > 90) sweep -= 360;
  const r = move.joint === "neck" ? 78 : 54;
  const pt = (d: number, rr = r) => ({ x: at.x + rr * Math.cos(rad(d)), y: at.y + rr * Math.sin(rad(d)) });
  const s = pt(a0), e = pt(a0 + sweep);
  const flag = Math.abs(sweep) > 180 ? 1 : 0, dir = sweep > 0 ? 1 : 0;

  return {
    legB: line(hip, knee, ankle), footB: foot(ankle, 0), armB: arm(pose.upperB, pose.foreB),
    legA: line(hip, kneeF, ankleF), footA: foot(ankleF, Math.max(0, pose.shinF)), torso: line(hip, chest),
    armA: arm(pose.upperA, pose.foreA), neck: line(chest, head),
    head, at, degrees: Math.round(Math.abs(sweep)),
    wedge: `M${n(at.x)} ${n(at.y)}L${n(s.x)} ${n(s.y)}A${r} ${r} 0 ${flag} ${dir} ${n(e.x)} ${n(e.y)}Z`,
    arc: `M${n(s.x)} ${n(s.y)}A${r} ${r} 0 ${flag} ${dir} ${n(e.x)} ${n(e.y)}`,
  };
}

const PATHS = ["armB", "legB", "footB", "legA", "footA", "neck", "torso", "wedge", "arc", "armA"] as const;

export function Mover({ move, className = "" }: { move: Move; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const live = useRef({ pose: move.from, x: move.ankleX ?? 200 });
  const reduced = useReducedMotion();
  // Server and first client render only; after that the frame loop owns the geometry.
  const first = useRef(solve(move.from, move, move.ankleX ?? 200)).current;

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const el = (k: string) => root.querySelector(`[data-k="${k}"]`)!;
    const nodes = Object.fromEntries(PATHS.map((k) => [k, el(k)]));
    const head = el("head"), dot = el("dot");

    const paint = () => {
      const g = solve(live.current.pose, move, live.current.x);
      for (const k of PATHS) nodes[k].setAttribute("d", g[k]);
      head.setAttribute("cx", n(g.head.x)); head.setAttribute("cy", n(g.head.y));
      dot.setAttribute("cx", n(g.at.x)); dot.setAttribute("cy", n(g.at.y));
      if (readout.current) readout.current.textContent = `${g.degrees}°`;
    };
    if (reduced) {
      live.current = { pose: move.to, x: move.ankleX ?? 200 };
      paint();
      return;
    }

    let raf = 0, last = 0, t = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now; t += dt;
      const wave = (1 - Math.cos((t / move.seconds) * Math.PI * 2)) / 2;
      const k = wave * wave * (3 - 2 * wave); // brief hold at each end
      const ease = 1 - Math.exp(-dt * 11);    // also blends smoothly between exercises
      const c = live.current, next = { ...c.pose };
      for (const key of Object.keys(next) as (keyof Pose)[]) {
        const goal = move.from[key] + (move.to[key] - move.from[key]) * k;
        next[key] += (goal - next[key]) * ease;
      }
      live.current = { pose: next, x: c.x + ((move.ankleX ?? 200) - c.x) * ease };
      paint();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf); last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [move, reduced]);

  return (
    <figure className={`mover ${className}`}>
      <svg ref={svg} viewBox="40 0 320 420" role="img" aria-label={`Animated figure showing: ${move.name}`}>
        <path className="m-ground" d="M50 409H350" />
        <g className="m-stool" data-on={!!move.stool}>
          <path d="M104 322H182" /><path d="M116 326L110 404M170 326L176 404" />
        </g>
        {PATHS.map((k) => <path key={k} data-k={k} className={`m-${k}`} d={first[k]} />)}
        <circle data-k="head" className="m-head" r="25" cx={first.head.x.toFixed(1)} cy={first.head.y.toFixed(1)} />
        <circle data-k="dot" className="m-dot" r="7" cx={first.at.x.toFixed(1)} cy={first.at.y.toFixed(1)} />
      </svg>
      <figcaption>
        <span className="m-name">{move.name}</span>
        <span className="m-read">{move.measure} <span ref={readout} className="m-deg" aria-hidden="true">{first.degrees}°</span></span>
      </figcaption>
    </figure>
  );
}
