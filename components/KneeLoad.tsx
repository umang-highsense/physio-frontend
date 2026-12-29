"use client";
import { useState } from "react";
import { motion } from "motion/react";

export function KneeLoad() {
  const [kg, setKg] = useState(5);
  return (
    <div className="load">
      <div className="load-bars" aria-hidden="true">
        <div><motion.i className="b-you" initial={{ scaleY: 0 }} whileInView={{ scaleY: kg / 80 }} viewport={{ once: true }} /><span>Off the scale</span></div>
        <div><motion.i className="b-knee" initial={{ scaleY: 0 }} whileInView={{ scaleY: (kg * 4) / 80 }} viewport={{ once: true }} /><span>Off each knee</span></div>
      </div>
      <div className="load-text">
        <label htmlFor="kg">If you lose <strong>{kg} kg</strong></label>
        <input id="kg" type="range" min={1} max={20} value={kg} onChange={(e) => setKg(+e.target.value)} />
        <p className="load-out" aria-live="polite">Your knee carries about <strong>{kg * 4} kg</strong> less with every step.</p>
        <p className="fine">Based on a study of overweight adults with knee arthritis: each unit of weight lost gave about four units less knee load per step (Messier et al., Arthritis & Rheumatism, 2005).</p>
      </div>
    </div>
  );
}
