import type { Metadata } from "next";
import Link from "next/link";
import { ConditionExplorer } from "@/components/ConditionExplorer";
import { Photo, Reveal } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata: Metadata = { title: "Physiotherapy and stroke rehabilitation", description: "See how physiotherapy helps stroke recovery, back, knee, shoulder and neck pain, with animated exercises." };

const visit = [
  { t: "Talk", d: "What hurts, since when, and what you want to get back to. Bring any scans, reports and a list of your medicines." },
  { t: "Test", d: "We check movement, strength and balance. Wear loose clothes you can bend in." },
  { t: "Treat", d: "Treatment starts gently, and you can ask to stop at any time." },
  { t: "Take home", d: "A few exercises to do between visits, shown to you and then practised with you." },
];

export default function Page() {
  return (
    <>
      <section className="wrap top">
        <h1>See the exercise. Understand the pain.</h1>
        <p className="lead">Choose what bothers you. The figure shows one exercise often used for it, and the angle a physiotherapist would measure.</p>
      </section>
      <section className="wrap"><ConditionExplorer />
        <p className="fine after">The animation is for explanation only. Please get checked before you try an exercise for pain, after surgery or after a stroke.</p></section>
      <section className="wrap sec first">
        <Photo src={photos.check} alt="A physiotherapist testing how far a knee bends" sizes="(max-width: 900px) 100vw, 560px" />
        <div><Reveal><h2>Your first visit</h2></Reveal>
        <ol className="visit-steps">{visit.map((v, i) => <li key={v.t}><Reveal delay={i * 0.08}><h3>{v.t}</h3><p>{v.d}</p></Reveal></li>)}</ol></div>
      </section>
      <section className="wrap"><Reveal className="alert">
        <h2>Go to a hospital first if</h2>
        <ul>
          <li>The face droops, an arm goes weak or speech is slurred, even briefly. Call 108 straight away.</li>
          <li>Back pain comes with numbness between the legs, or trouble passing urine or stool.</li>
          <li>You have had a bad fall and cannot put weight on the leg.</li>
        </ul>
      </Reveal></section>
      <section className="wrap sec center"><Reveal><h2>Not sure which one is yours?</h2><p className="lead">You do not need to know the name of the problem. Finding it is our job.</p>
        <Link className="btn" href="/contact">Book a visit</Link></Reveal></section>
    </>
  );
}
