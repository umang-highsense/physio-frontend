"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

type Point = [number, number];
type Props = {
  /** Points on a 960 x 640 grid laid over a 3:2 photo. */
  joint: Point; from: Point; to: Point; tag: Point;
  label: string; start: number; end: number; radius?: number;
};

/** Draws a joint-angle measurement on top of a photo, the way a physiotherapist takes one. */
export function Measure({ joint, from, to, tag, label, start, end, radius = 170 }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(svg, { amount: 0.3 });
  const reduced = useReducedMotion();
  const polar = ([x, y]: Point) => ({ a: Math.atan2(y - joint[1], x - joint[0]), r: Math.hypot(x - joint[0], y - joint[1]) });
  const A = polar(from), B = polar(to);
  const at = (a: number, r: number) => `${(joint[0] + r * Math.cos(a)).toFixed(1)} ${(joint[1] + r * Math.sin(a)).toFixed(1)}`;
  const shape = (k: number) => {
    const a = A.a + (B.a - A.a) * k, r = A.r + (B.r - A.r) * k, dir = B.a > A.a ? 1 : 0;
    const arc = `${at(A.a, radius)}A${radius} ${radius} 0 0 ${dir} ${at(a, radius)}`;
    return { arm: `M${joint.join(" ")}L${at(a, r)}`, arc: `M${arc}`, fill: `M${joint.join(" ")}L${arc}Z`, n: Math.round(start + (end - start) * k) };
  };
  const done = shape(1);

  useEffect(() => {
    const root = svg.current;
    if (!root || !inView || reduced) return;
    const q = (s: string) => root.querySelector(s)!;
    const arm = q(".ms-arm"), arc = q(".ms-arc"), fill = q(".ms-fill"), num = q(".ms-num");
    const run = animate(0, 1, {
      duration: 2, delay: 0.5, ease: [0.45, 0, 0.2, 1], repeat: Infinity, repeatType: "mirror", repeatDelay: 1.4,
      onUpdate: (k) => {
        const s = shape(k);
        arm.setAttribute("d", s.arm); arc.setAttribute("d", s.arc); fill.setAttribute("d", s.fill); num.textContent = `${s.n}°`;
      },
    });
    return () => run.stop();
    // The geometry is fixed for each photo, so only visibility restarts it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced]);

  return (
    <svg ref={svg} className="measure" viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="ms-fill" d={done.fill} />
      <path className="ms-base" d={`M${joint.join(" ")}L${from.join(" ")}`} />
      <path className="ms-arm" d={done.arm} />
      <path className="ms-arc" d={done.arc} />
      <circle className="ms-pulse" cx={joint[0]} cy={joint[1]} r="13" />
      <circle className="ms-dot" cx={joint[0]} cy={joint[1]} r="11" />
      <g transform={`translate(${tag[0]} ${tag[1]})`}><g className="ms-box">
        <rect className="ms-tag" width="226" height="62" rx="14" />
        <text className="ms-label" x="16" y="39">{label}</text>
        <text className="ms-num" x="210" y="42">{done.n}°</text>
      </g></g>
    </svg>
  );
}
