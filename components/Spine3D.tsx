"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { photos } from "@/lib/photos";
import type { Region, SpineView } from "@/lib/spine";

const parts: { id: Region; tab: string; title: string; text: string; slider: string; ends: [string, string]; say: (b: number) => string; href: string }[] = [
  { id: "neck", tab: "Neck", title: "The neck holds up your head all day",
    text: "Seven small bones carry it. The further your head drops forward, the harder the neck muscles pull to stop it falling.",
    slider: "Look down at your phone", ends: ["Head up", "Head down"],
    // Hansraj 2014, load on the neck at 0, 15, 30, 45 and 60 degrees.
    say: (b) => { const kg = [5, 12, 18, 22, 27], p = b * 4, i = Math.min(3, Math.floor(p)); return `At ${Math.round(b * 60)}° your neck works against about ${Math.round(kg[i] + (kg[i + 1] - kg[i]) * (p - i))} kg.`; },
    href: "/physiotherapy#neck" },
  { id: "mid", tab: "Upper back", title: "The upper back is built to turn",
    text: "Twelve bones, each joined to a pair of ribs. Long hours of sitting stiffen this part, and the neck and shoulders then do its work.",
    slider: "Slump in your chair", ends: ["Sitting tall", "Slumped"],
    say: (b) => b < 0.15 ? "Sitting tall, the load is shared along the whole back." : b < 0.6 ? "The upper back rounds and the head drifts forward." : "The back muscles are now stretched and working without a rest.",
    href: "/physiotherapy#shoulder" },
  { id: "low", tab: "Lower back", title: "The lower back takes the most weight",
    text: "Five large bones with thick discs between them. Nerves to your legs leave from here, which is why a back problem can hurt down the leg.",
    slider: "Bend from the back", ends: ["Upright", "Bent over"],
    say: (b) => b < 0.15 ? "Upright, the discs are loaded evenly." : b < 0.6 ? "The front of each disc is squeezed as the back rounds." : "Heavy lifting like this strains the back. Bending at the hips and knees spreads the load.",
    href: "/physiotherapy#back" },
];

export function Spine3D() {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<SpineView | null>(null);
  const [state, setState] = useState<"wait" | "ready" | "failed">("wait");
  const [region, setRegion] = useState<Region>("neck");
  const [bend, setBend] = useState(0);
  const [touched, setTouched] = useState(false);
  const near = useInView(host, { once: true, margin: "500px 0px" });
  const visible = useInView(host);
  const reduced = useReducedMotion();
  const part = parts.find((p) => p.id === region)!;
  const pick = (r: Region) => { setRegion(r); setBend(0); };

  useEffect(() => {
    if (!near || !host.current) return;
    let gone = false;
    import("@/lib/spine").then((m) => gone ? null : m.createSpine(host.current!, !!reduced, pick)).then((v) => {
      if (!v) return;
      if (gone) return v.dispose();
      view.current = v; setState("ready");
    }).catch(() => !gone && setState("failed"));
    return () => { gone = true; view.current?.dispose(); view.current = null; };
  }, [near, reduced]);
  useEffect(() => { view.current?.play(visible); }, [visible, state]);
  useEffect(() => { view.current?.set(region, bend); }, [region, bend, state]);

  return (
    <div className="spine3d">
      <div className="spine3d-stage" data-state={state}>
        <div ref={host} className="spine3d-host" onPointerDown={() => setTouched(true)} />
        {state === "failed" ? <Image src={photos.neck} alt="A woman stretching her neck" fill sizes="50vw" /> : <span className="hint" data-off={touched}>Drag to turn. Tap a part to select it.</span>}
      </div>
      <div className="spine3d-text">
        <div className="seg" role="group" aria-label="Part of the spine">
          {parts.map((p) => (
            <button key={p.id} aria-pressed={p.id === region} onClick={() => pick(p.id)}>
              {p.id === region && <motion.span layoutId="seg-on" className="seg-on" />}<span>{p.tab}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={region} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
            <h3>{part.title}</h3><p>{part.text}</p>
            <label htmlFor="bend">{part.slider}</label>
            <input id="bend" type="range" min={0} max={1} step={0.01} value={bend} aria-valuetext={part.say(bend)} onChange={(e) => setBend(+e.target.value)} />
            <div className="ends" aria-hidden="true"><span>{part.ends[0]}</span><span>{part.ends[1]}</span></div>
            <p className="say">{part.say(bend)}</p>
            <Link className="btn" href={part.href}>See the exercise for this</Link>
            {region === "neck" && <p className="fine">Load estimates from a computer model of the neck (Hansraj, Surgical Technology International, 2014).</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
