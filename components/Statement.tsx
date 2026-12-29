"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { photos } from "@/lib/photos";

const parts: (string | StaticImageData)[] = [..."Pain makes your world smaller.".split(" "), photos.kneeSofa, ..."The right movement, one step at a time,".split(" "), photos.arms, ..."opens it up again.".split(" ")];

function Part({ part, i, p }: { part: string | StaticImageData; i: number; p: MotionValue<number> }) {
  const at = i / parts.length;
  const opacity = useTransform(p, [at, at + 0.09], [0.16, 1]);
  const width = useTransform(p, [at - 0.04, at + 0.12], ["0em", "1.9em"]);
  if (typeof part === "string") return <><motion.span style={{ opacity }}>{part}</motion.span> </>;
  return <><motion.span className="pill" style={{ width }}><Image src={part} alt="" fill sizes="220px" /></motion.span> </>;
}

/** A sentence that lights up word by word as it is scrolled through. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const full = useTransform(scrollYProgress, () => 1);
  return <p ref={ref} className="statement">{parts.map((x, i) => <Part key={i} part={x} i={i} p={reduced ? full : scrollYProgress} />)}</p>;
}
