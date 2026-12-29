"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { photos } from "@/lib/photos";

export function Compare() {
  const [x, setX] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const demo = useRef<{ stop: () => void } | null>(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  // One slow sweep when it first appears shows that it can be dragged.
  useEffect(() => {
    if (!seen || reduced) return;
    demo.current = animate(50, [50, 82, 22, 50], { duration: 3.2, ease: "easeInOut", onUpdate: setX });
    return () => demo.current?.stop();
  }, [seen, reduced]);
  const sizes = "(max-width: 1200px) 100vw, 1160px";
  return (
    <div ref={box} className="compare" style={{ "--x": `${x}%` } as React.CSSProperties}>
      <Image src={photos.floor} alt="A woman stretching comfortably on the floor" fill sizes={sizes} placeholder="blur" />
      <span className="tag right">Moving again</span>
      <div className="compare-top"><Image src={photos.desk} alt="A woman at a desk holding her sore back" fill sizes={sizes} placeholder="blur" /><span className="tag left">Sitting in pain</span></div>
      <i className="compare-line"><svg viewBox="0 0 24 24"><path d="M9 6L3 12L9 18M15 6L21 12L15 18" /></svg></i>
      <input type="range" min={0} max={100} step={1} value={Math.round(x)} aria-label="Compare the two photos"
        onPointerDown={() => demo.current?.stop()} onKeyDown={() => demo.current?.stop()} onChange={(e) => setX(+e.target.value)} />
    </div>
  );
}
