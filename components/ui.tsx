"use client";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";

export const ease = [0.22, 0.8, 0.3, 1] as const;

export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease }}>{children}</MotionConfig>;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease }}>
      {children}
    </motion.div>
  );
}

type PhotoProps = { src: StaticImageData; alt: string; sizes: string; className?: string; preload?: boolean; position?: string; children?: ReactNode };

/** A photo that wipes open from the left while it settles into place. */
export function Photo({ src, alt, sizes, className = "", preload, position, children }: PhotoProps) {
  return (
    <motion.div className={`photo ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div className="photo-in" transition={{ duration: 1.1, ease }}
        variants={{ hide: { clipPath: "inset(0% 100% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}>
        <motion.div className="photo-in" variants={{ hide: { scale: 1.14 }, show: { scale: 1 } }} transition={{ duration: 1.7, ease }}>
          <Image src={src} alt={alt} fill sizes={sizes} preload={preload} placeholder="blur" style={{ objectPosition: position }} />
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
