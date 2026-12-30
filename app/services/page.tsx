import type { Metadata } from "next";
import { BodyCheck } from "@/components/BodyCheck";
import { Aurora, Cta, FinalCta, Vert, Words } from "@/components/bits";
import { Routine } from "@/components/Routine";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Physiotherapy Services", description: "Orthopedic, sports, back and neck, post-surgical, neurological, posture, joint pain, exercise therapy and women's health physiotherapy in Surat." };

export default function Services() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44"><Aurora />
        <Vert className="right-[7%] top-[26%] w-24 text-teal/10 md:w-44" /><Vert className="bottom-[10%] right-[30%] w-16 text-teal/8" delay={-3} />
        <div className="wrap"><Words as="h1" hero className="h1 max-w-[13ch]">Care for the way you move</Words>
          <p data-hero className="lead mt-7">Nine programmes, one approach: find the cause, ease the pain, build the strength to keep it away.</p>
          <div data-hero className="row mt-9"><Cta href="#list">See all services</Cta><Cta href="#check" kind="ghost">Where does it hurt?</Cta></div></div>
      </section>
      <section id="list" className="wrap grid gap-6 pb-24 pt-6 md:grid-cols-2 md:pb-32 lg:grid-cols-3"><h2 className="sr-only">All services</h2>{services.map((s) => <ServiceCard key={s.id} s={s} />)}</section>
      <section id="check" className="bg-mist"><div className="wrap sec"><Words className="h2">Where does it hurt?</Words><p data-reveal className="lead mt-5">Not sure which service you need? Tap the body and answer two short questions.</p><div data-reveal><BodyCheck /></div></div></section>
      <section className="wrap sec"><Words className="h2 max-w-[16ch]">Move with us for 4 minutes</Words><p data-reveal className="lead mt-5">Five easy exercises for people who sit a lot. Follow the figure, right here.</p><div data-reveal className="rounded-[26px] shadow-soft"><Routine /></div></section>
      <FinalCta title="Not sure where to start?" text="Book an assessment. We will check how you move and suggest the right programme." />
    </>
  );
}
