"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** A rounded photo that opens out to the full width of the screen on scroll. */
export function GrowPhoto({ src, alt, position }: { src: StaticImageData; alt: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 1", "start 0.15"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(12% 22% 12% 22% round 40px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  return (
    <div ref={ref} className="photo">
      <motion.div className="photo-in" style={reduced ? undefined : { clipPath }}>
        <motion.div className="photo-in" style={reduced ? undefined : { scale }}>
          <Image src={src} alt={alt} fill sizes="100vw" placeholder="blur" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
    </div>
  );
}
