import type { Metadata } from "next";
import Image from "next/image";
import { Eye, HeartHandshake, UserRound } from "lucide-react";
import { Aurora, Cta, Edit, FinalCta, ParallaxPhoto, Vert, Words } from "@/components/bits";
import { Tilt } from "@/components/Motion";
import { Spine3D } from "@/components/Spine3D";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Us", description: "Meet Physio Joy: our mission, how we think about physiotherapy, the therapists and the story of the clinic in Mota Varachha, Surat." };

const beliefs = [
  { t: "Listen", d: "Your story usually points to the cause. We start there." },
  { t: "Explain", d: "Pain is less frightening once you understand it." },
  { t: "Treat", d: "Hands-on care eases the way for movement." },
  { t: "Strengthen", d: "Strength is what helps you stay well." },
];
const trust = [
  { t: "Nothing hidden", d: "You know what each session is for, and what you can expect from it, before it starts." },
  { t: "Your privacy matters", d: "What you tell us stays between you and your therapist." },
  { t: "We say when to see a doctor", d: "If your signs point to something physiotherapy should not treat, we tell you so." },
];
const emptyTeam = [0, 1, 2].map(() => ({ name: "Therapist name", role: "Role", qualification: "Degree and university", experience: "Years of practice", focus: "Areas of special interest" }));
const emptyTimeline = [
  { year: "Year", title: "The clinic opens", text: "Add when and why the clinic was started." },
  { year: "Year", title: "The team grows", text: "Add who joined, or a new service you began." },
  { year: "Year", title: "A new space or equipment", text: "Add a move, a renovation or new equipment." },
  { year: "Today", title: "Where you are now", text: "Add what the clinic is proud of today." },
];

export default function About() {
  const team = site.team.length ? site.team : site.showPlaceholders ? emptyTeam : [];
  const timeline = site.timeline.length ? site.timeline : site.showPlaceholders ? emptyTimeline : [];
  const facts = (t: (typeof emptyTeam)[number]) => [["Qualification", t.qualification], ["Experience", t.experience], ["Focus", t.focus]];
  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-32 md:pt-44"><Aurora />
        <Vert className="right-[4%] top-[20%] w-20 text-teal/10 md:w-32" />
        <div className="wrap"><Words as="h1" hero className="h1 max-w-[13ch]">Good care starts with being heard</Words>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:items-end">
            <div data-hero><p className="lead">Physio Joy helps people in Surat move without fear of pain. We work with sore backs, stiff shoulders, injured athletes and families rebuilding life after a stroke.</p><div className="row mt-8"><Cta href="/contact#book" arrow>Book an Appointment</Cta></div></div>
            <div data-hero className="grid grid-cols-[1.5fr_1fr] gap-4 md:gap-6">
              <ParallaxPhoto src={photos.neck} alt="A woman stretching her neck at home" sizes="(max-width: 1023px) 60vw, 440px" preload className="h-[320px] rounded-[36px_36px_36px_110px] md:h-[480px]" />
              <ParallaxPhoto src={photos.arms} alt="A smiling woman stretching both arms overhead" sizes="(max-width: 1023px) 40vw, 290px" amount={11} className="mt-14 h-[260px] rounded-[36px_110px_36px_36px] md:mt-28 md:h-[370px]" />
            </div>
          </div></div>
      </section>

      <section className="wrap sec grid gap-6 md:grid-cols-2">
        {[{ i: HeartHandshake, t: "Our mission", d: "To help every patient understand their pain, recover safely and trust their body again.", c: "bg-mint" }, { i: Eye, t: "Our vision", d: "A city where people get help early, move every day and grow older with strength.", c: "bg-sky" }].map((x) => (
          <div key={x.t} data-reveal><Tilt max={4} className={`h-full rounded-[36px] p-9 md:p-14 ${x.c}`}><x.i size={42} strokeWidth={1.5} className="text-teal" aria-hidden /><h2 className="mt-8 text-xl text-teal">{x.t}</h2><p className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight md:text-[2rem]">{x.d}</p></Tilt></div>))}
      </section>

      <section className="bg-mist"><div className="wrap sec">
        <div className="grid gap-8 lg:grid-cols-2"><Words className="h2 max-w-[13ch]">How we think about physiotherapy</Words><p data-reveal className="lead self-end">Bodies are strong and able to adapt. Our work is to remove what is in the way, then help you build. Turn the spine below to see what your daily habits ask of it.</p></div>
        <ul className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">{beliefs.map((b) => <li key={b.t} data-reveal className="border-t-2 border-teal pt-5"><h3 className="text-xl">{b.t}</h3><p className="mt-2 text-soft">{b.d}</p></li>)}</ul>
        <div data-reveal className="mt-14"><Spine3D /></div>
      </div></section>

      {team.length > 0 && <section className="wrap sec">
        <Words className="h2">Meet the therapists</Words>
        <p data-reveal className="lead mt-5">The people who will look after you, with their qualifications and experience.</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{team.map((t, i) => (
          <li key={i} data-reveal><Tilt className="group h-full overflow-hidden rounded-[32px] border border-line bg-white shadow-soft">
            <div className={`relative grid aspect-[5/4] place-items-center overflow-hidden ${["bg-mint", "bg-sky", "bg-beige"][i % 3]}`}>
              {"photo" in t && t.photo ? <Image src={t.photo as string} alt={`Portrait of ${t.name}`} fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <><UserRound size={120} strokeWidth={0.9} className="text-teal/50" aria-hidden /><span className="absolute bottom-4 text-sm"><Edit>Add photo</Edit></span></>}</div>
            <div className="p-7"><h3 className="text-2xl">{t.name}</h3><p className="text-teal">{t.role}</p>
              <dl className="mt-5 space-y-3">{facts(t).map(([k, v]) => <div key={k} className="border-t border-line pt-3"><dt className="text-sm text-soft">{k}</dt><dd>{site.team.length ? v : <Edit>{v}</Edit>}</dd></div>)}</dl></div>
          </Tilt></li>))}</ul>
      </section>}

      {timeline.length > 0 && <section className="relative isolate overflow-hidden"><Aurora /><div className="wrap sec">
        <Words className="h2 text-center">Our journey</Words>
        <ol className="relative mx-auto mt-16 max-w-[920px]">
          <i className="absolute bottom-0 left-[27px] top-0 w-1 rounded bg-mint md:left-1/2 md:-ml-0.5" aria-hidden="true" /><i data-draw className="absolute bottom-0 left-[27px] top-0 w-1 rounded bg-teal md:left-1/2 md:-ml-0.5" aria-hidden="true" />
          {timeline.map((t, i) => (
            <li key={i} data-reveal className={`relative pb-14 pl-20 last:pb-0 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}>
              <span className={`absolute left-0 top-0 grid size-14 place-items-center rounded-full bg-white shadow-soft ${i % 2 ? "md:-left-7" : "md:left-auto md:-right-7"}`}><svg viewBox="-36 -24 72 52" className="w-8 fill-none stroke-teal" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M-22 -9L0 6L22 -9M0 6V13" /></svg></span>
              <p>{site.timeline.length ? <strong className="font-semibold text-teal">{t.year}</strong> : <Edit>{t.year}</Edit>}</p><h3 className="mt-2 text-2xl">{t.title}</h3><p className="mt-2 text-soft">{t.text}</p>
            </li>))}
        </ol></div></section>}

      <section className="wrap sec grid items-center gap-12 lg:grid-cols-2">
        <ParallaxPhoto src={photos.couple} alt="An older couple enjoying a walk in the park" sizes="(max-width: 1023px) 100vw, 580px" className="h-[380px] rounded-[150px_36px_36px_36px] md:h-[560px]" />
        <div><Words className="h2">Why patients trust us</Words><ul className="mt-9 space-y-7">{trust.map((t) => <li key={t.t} data-reveal className="flex gap-5"><i className="mark mt-1 h-9 shrink-0 text-teal" aria-hidden="true" /><div><h3 className="text-xl">{t.t}</h3><p className="mt-1.5 text-soft">{t.d}</p></div></li>)}</ul></div>
      </section>

      <FinalCta title="Come and talk to us" text="You do not need to know the name of the problem. Finding it is our job." />
    </>
  );
}
