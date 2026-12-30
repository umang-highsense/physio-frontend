"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Pencil, Quote } from "lucide-react";
import { site } from "@/lib/site";

const empty = [
  { quote: "Add a real patient review here. One or two sentences about how they feel now works best.", name: "Patient name", detail: "Treatment" },
  { quote: "Your second review goes here. You can copy it from Google with the patient's permission.", name: "Patient name", detail: "Treatment" },
  { quote: "Your third review goes here. Different problems and ages help new visitors recognise themselves.", name: "Patient name", detail: "Treatment" },
];

export function Testimonials() {
  const real = site.testimonials.length > 0, list = real ? site.testimonials : empty;
  const [[i, dir], set] = useState([0, 1]);
  const go = (d: number) => set([(i + d + list.length) % list.length, d]);
  const t = list[i];
  const arrow = "grid size-14 place-items-center rounded-full border border-line bg-white text-teal transition hover:bg-teal hover:text-white active:scale-95";
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Patient reviews" className="glass relative overflow-hidden rounded-[32px] p-8 md:p-14">
      <Quote size={56} className="fill-mint text-mint" aria-hidden />
      <div className="mt-6 grid min-h-[270px] md:min-h-[210px]" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.figure key={i} custom={dir} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
            onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 70) go(info.offset.x < 0 ? 1 : -1); }}
            variants={{ in: (d: number) => ({ opacity: 0, x: d * 90 }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: d * -90 }) }}
            initial="in" animate="on" exit="out" transition={{ duration: 0.5, ease: [0.22, 0.8, 0.3, 1] }} className="cursor-grab touch-pan-y select-none active:cursor-grabbing">
            <blockquote className="max-w-[34ch] font-display text-2xl font-medium leading-snug tracking-tight md:text-[2rem]">{t.quote}</blockquote>
            <figcaption className="mt-7">{real ? <><strong className="font-semibold">{t.name}</strong><span className="text-soft">, {t.detail}</span></> : <span className="edit"><Pencil size={14} aria-hidden />{t.name}, {t.detail}</span>}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="flex">{list.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} aria-current={k === i} onClick={() => set([k, k > i ? 1 : -1])} className="grid h-11 min-w-9 place-items-center"><i className={`block h-2 rounded-full transition-all duration-500 ease-out-soft ${k === i ? "w-9 bg-teal" : "w-2 bg-[#8fbcb2]"}`} /></button>)}</div>
        <div className="flex gap-3"><button className={arrow} onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft aria-hidden /></button><button className={arrow} onClick={() => go(1)} aria-label="Next review"><ChevronRight aria-hidden /></button></div>
      </div>
    </div>
  );
}
