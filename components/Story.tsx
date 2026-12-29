"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { photos } from "@/lib/photos";
import { Reveal } from "./ui";

const steps = [
  { t: "We find what is really causing it", d: "You tell us what hurts and when. We watch how you move, test your strength and measure how far each joint goes. The sore spot is not always where the problem starts.", src: photos.check, alt: "A physiotherapist testing how far a knee bends" },
  { t: "We calm the pain and free the joint", d: "Hands-on treatment and gentle exercise ease the irritation. You learn which positions help and which to leave alone for now.", src: photos.calf, alt: "A physiotherapist working on a tight calf muscle" },
  { t: "We make you strong enough to keep it", d: "Your exercises grow with you, and you get a short routine for home. The aim is that you no longer need us.", src: photos.arms, alt: "A smiling woman stretching both arms overhead" },
];

function Layer({ i, p }: { i: number; p: MotionValue<number> }) {
  // Each new photo slides up over the last one midway between two texts.
  const from = 0.22 + (i - 1) * 0.38;
  const clipPath = useTransform(p, [from, from + 0.18], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(p, [from, from + 0.5], [1.14, 1]);
  return (
    <motion.div className="story-layer" style={i ? { clipPath } : undefined}>
      <motion.div className="photo-in" style={{ scale }}>
        <Image src={steps[i].src} alt={steps[i].alt} fill sizes="(max-width: 900px) 100vw, 55vw" placeholder="blur" loading="eager" />
      </motion.div>
    </motion.div>
  );
}

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "end 0.65"] });
  return (
    <div ref={ref} className="story">
      <div className="story-stage">
        {steps.map((s, i) => <Layer key={s.t} i={i} p={scrollYProgress} />)}
        <motion.i className="story-bar" style={{ scaleX: scrollYProgress }} />
      </div>
      <ol>{steps.map((s, i) => (
        <li key={s.t}><Reveal><span className="num">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></Reveal></li>
      ))}</ol>
    </div>
  );
}
