"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion, MotionConfig, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

let lenis: Lenis | undefined;
export const pauseScroll = (on: boolean) => (on ? lenis?.stop() : lenis?.start());

/** Smooth scrolling for the whole site. Off for people who ask for less motion. */
export function Providers({ children }: { children: ReactNode }) {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = (lenis = new Lenis({ lerp: 0.11, anchors: { offset: -104 } }));
    const tick = (t: number) => l.raf(t * 1000);
    l.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = undefined; };
  }, []);
  useEffect(() => { if (!location.hash) lenis?.scrollTo(0, { immediate: true, force: true }); }, [path]);
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.22, 0.8, 0.3, 1] }}>{children}</MotionConfig>;
}

/**
 * Runs the scroll animations of a page. Pages stay plain server components and only mark elements:
 * data-words (headline reveal), data-reveal (staggered entrance), data-parallax="8",
 * data-count="9", data-draw (line that grows), data-stack (card that settles back).
 */
export function ScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(`main ${s}`);
      const wait = document.documentElement.classList.contains("seen") ? 0.35 : Math.max(0.1, 1.65 - performance.now() / 1000);

      all("[data-words]").forEach((el) => {
        const hero = el.dataset.words === "hero";
        gsap.from(el.querySelectorAll(".w > span"), { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.055, delay: hero ? wait : 0,
          scrollTrigger: hero ? undefined : { trigger: el, start: "top 86%", once: true } });
      });
      gsap.from(all("[data-hero]"), { opacity: 0, y: 28, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: wait + 0.35 });

      const items = all("[data-reveal]");
      gsap.set(items, { opacity: 0, y: 44 });
      ScrollTrigger.batch(items, { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", stagger: 0.1, clearProps: "transform" }) });

      all("[data-parallax]").forEach((el) => {
        const d = Number(el.dataset.parallax);
        gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      all("[data-count]").forEach((el) => {
        const n = { v: 0 }, end = Number(el.dataset.count);
        gsap.to(n, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(n.v).toLocaleString("en-IN"); }, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      all("[data-draw]").forEach((el) => gsap.from(el, { scaleY: 0, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: true } }));
    });
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
      gsap.utils.toArray<HTMLElement>("main [data-stack]").forEach((el, i, list) => {
        if (i < list.length - 1) gsap.to(el, { scale: 0.93, ease: "none", scrollTrigger: { trigger: list[i + 1], start: "top bottom", end: "top 120px", scrub: true } });
      });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return null;
}

const finePointer = () => matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

/** Pulls its content gently towards the pointer. */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useSpring(0, { stiffness: 220, damping: 18 }), y = useSpring(0, { stiffness: 220, damping: 18 });
  return (
    <motion.span className={`inline-flex ${className}`} style={{ x, y }}
      onPointerMove={(e) => { if (!finePointer()) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.28); y.set((e.clientY - r.top - r.height / 2) * 0.36); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>
  );
}

/** Tilts in 3D under the pointer, with a soft light that follows it. */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 20 }), ry = useSpring(0, { stiffness: 160, damping: 20 });
  const gx = useMotionValue(50), gy = useMotionValue(0), glow = useSpring(0, { stiffness: 120, damping: 24 });
  const light = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / .5), transparent 62%)`;
  return (
    <motion.div ref={box} className={`relative ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (!finePointer()) return;
        const r = box.current!.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 2 * max); rx.set((0.5 - py) * 2 * max); gx.set(px * 100); gy.set(py * 100); glow.set(1);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); glow.set(0); }}>
      {children}
      <motion.i aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: light, opacity: glow }} />
    </motion.div>
  );
}
