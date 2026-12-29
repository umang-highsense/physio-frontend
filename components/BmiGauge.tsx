"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

// Cut-offs commonly used for Asian Indian adults.
const bands = [
  { upto: 18.5, name: "Underweight", note: "Losing weight is not the goal here. A strength and food plan may help, and a doctor can check for a cause.", c: "blue" },
  { upto: 23, name: "Healthy range", note: "Keep doing what works. Strength and stamina are good goals from here.", c: "green" },
  { upto: 25, name: "Overweight", note: "A good time to start. Small, steady changes now are easier than big ones later.", c: "yellow" },
  { upto: Infinity, name: "Obese range", note: "A guided plan that protects your knees and back is a safe way to begin.", c: "red" },
];
const MIN = 14, MAX = 36;
const angle = (b: number) => -90 + ((Math.min(MAX, Math.max(MIN, b)) - MIN) / (MAX - MIN)) * 180;
const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(150 + r * Math.cos(a)).toFixed(2)} ${(150 + r * Math.sin(a)).toFixed(2)}`;
};

export function BmiGauge() {
  const [cm, setCm] = useState(165);
  const [kg, setKg] = useState(62);
  const bmi = Math.round((kg / (cm / 100) ** 2) * 10) / 10;
  const band = bands.find((b) => bmi < b.upto)!;
  return (
    <div className="bmi">
      <div className="bmi-gauge">
        <svg viewBox="0 0 300 172" role="img" aria-label={`BMI ${bmi.toFixed(1)}, ${band.name}`}>
          {bands.map((b, i) => (
            <path key={b.name} className={`arc-${b.c}`} data-on={b === band}
              d={`M${at(angle(i ? bands[i - 1].upto : MIN) + 1, 122)}A122 122 0 0 1 ${at(angle(b.upto) - 1, 122)}`} />
          ))}
          <motion.g initial={false} animate={{ rotate: angle(bmi) }} style={{ transformBox: "view-box", transformOrigin: "150px 150px" }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}>
            <path className="needle" d="M150 150V52" />
          </motion.g>
          <circle className="needle-hub" cx="150" cy="150" r="9" />
        </svg>
        <p className="bmi-num">{bmi.toFixed(1)}</p>
        <p className="bmi-name">{band.name}</p>
      </div>
      <div className="bmi-form">
        <label htmlFor="cm">Height <strong>{cm} cm</strong></label>
        <input id="cm" type="range" min={135} max={200} value={cm} onChange={(e) => setCm(+e.target.value)} />
        <label htmlFor="wt">Weight <strong>{kg} kg</strong></label>
        <input id="wt" type="range" min={35} max={150} value={kg} onChange={(e) => setKg(+e.target.value)} />
        <p className="bmi-note" aria-live="polite">{band.note}</p>
        <Link className="btn" href="/contact?for=weight">Ask about a plan</Link>
        <p className="fine">For adults, using the cut-offs common for Indians (23 and 25). BMI is a first check only. It does not measure muscle and does not apply in pregnancy.</p>
      </div>
    </div>
  );
}
