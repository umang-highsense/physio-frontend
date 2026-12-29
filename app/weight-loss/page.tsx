import type { Metadata } from "next";
import { BmiGauge } from "@/components/BmiGauge";
import { KneeLoad } from "@/components/KneeLoad";
import { Measure } from "@/components/Measure";
import { Mover } from "@/components/Mover";
import { Photo, Reveal } from "@/components/ui";
import { moves } from "@/lib/moves";
import { photos } from "@/lib/photos";

export const metadata: Metadata = { title: "Guided weight loss", description: "Weight loss guided by physiotherapy, planned around your knees and back. Check your BMI and see what losing weight does for your joints." };

const stages = [
  { t: "Check", src: photos.kneeSofa, alt: "A man sitting and holding his knee", pos: "50% 45%", d: "Weight, waist, joints, stamina and any health conditions. This decides what is safe for you." },
  { t: "Start light", src: photos.mat, alt: "A person stretching towards their feet on a mat", pos: "50% 70%", d: "Low-impact exercise that your knees and back can manage." },
  { t: "Add strength", src: photos.shoulder, alt: "A woman exercising at home on a mat", pos: "20% 50%", d: "More resistance as you improve. Keeping muscle while you lose weight is what keeps you strong." },
  { t: "Keep it", src: photos.arms, alt: "A smiling woman stretching both arms overhead", pos: "50% 45%", d: "A routine you can hold on your own, with check-ins to adjust it." },
];

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="hero-text"><h1 className="smaller">Lose weight without hurting your knees.</h1>
          <p className="lead">Exercise planned by people who treat joints. You start where your body is today and build from there.</p>
          <div className="row"><a className="btn" href="#bmi">Check your BMI</a></div></div>
        <Photo className="hero-photo" src={photos.floor} alt="A woman exercising on a mat at home" sizes="(max-width: 900px) 100vw, 60vw" preload>
          <Measure joint={[428, 182]} from={[455, 425]} to={[612, 272]} tag={[560, 96]} label="Knee angle" start={0} end={56} radius={110} />
        </Photo>
      </section>
      <section id="bmi" className="sec tint"><div className="wrap">
        <Reveal><h2>Where are you now?</h2></Reveal><Reveal delay={0.08}><BmiGauge /></Reveal></div></section>
      <section className="wrap sec"><Reveal><h2>What your knees gain</h2></Reveal><Reveal delay={0.08}><KneeLoad /></Reveal></section>
      <section className="wrap">
        <Reveal><h2>Four stages, at your pace</h2><p className="lead">You move to the next one only when you are ready.</p></Reveal>
        <ol className="stages">{stages.map((s) => (
          <li key={s.t}><Photo src={s.src} alt={s.alt} sizes="(max-width: 900px) 50vw, 280px" position={s.pos} /><Reveal><h3>{s.t}</h3><p>{s.d}</p></Reveal></li>))}</ol>
      </section>
      <section className="wrap sec pair">
        <Photo src={photos.salad} alt="A bowl of colourful salad" sizes="(max-width: 900px) 100vw, 560px" />
        <Reveal><h2>Food you already eat, in better balance</h2>
          <p className="lead">More vegetables and dal, sensible portions of rice and rotli, and fewer fried snacks. Small changes to home food last longer than a strict diet.</p></Reveal>
      </section>
      <section className="tint sec"><div className="wrap pair">
        <Reveal><h2>Try this one today</h2>
          <p className="lead">March on the spot for one minute, holding a chair if you need it. Stop if you feel pain, dizziness or tightness in the chest.</p>
          <p className="fine after">Results differ from person to person. If you have diabetes, heart disease or high blood pressure, or you are pregnant, speak to your doctor before you start.</p></Reveal>
        <Mover move={moves.march} />
      </div></section>
    </>
  );
}
