import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Aurora, Cta, Edit, FinalCta, Vert, Words } from "@/components/bits";
import { BookingForm } from "@/components/BookingForm";
import { MapCard } from "@/components/MapCard";
import { addressLines, directionsUrl, listingUrl, site, telUrl, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Contact and Booking", description: "Book a physiotherapy appointment at Physio Joy, 316/317 Platinum Point, Sudama Chowk, Mota Varachha, Surat. Directions, hours and answers." };

const faqs = [
  { q: "Will physiotherapy hurt?", a: "Some stretches and exercises can feel uncomfortable, a little like working a tired muscle. Sharp pain is a sign to stop, so tell the therapist straight away and they will change it." },
  { q: "How many visits will I need?", a: "It depends on the problem and how long you have had it. After the first assessment you should get a plan with a rough number of visits and what each stage is for." },
  { q: "Should I rest until the pain goes?", a: "Usually not completely. For most back, neck and joint pain, gentle movement helps more than bed rest. After an injury or operation, follow the advice you were given." },
  { q: "What should I bring and wear?", a: "Bring any X-rays, scans, reports and a list of your medicines. Wear loose clothes that let the therapist see and move the painful area." },
  { q: "When should I go to a hospital instead?", a: "Call 108 for a drooping face, sudden weakness, slurred speech or chest pain. See a doctor the same day for numbness between the legs, trouble passing urine, or an injury you cannot put weight on." },
];

export default function Contact() {
  const wa = whatsappUrl("Hello Physio Joy, I have a question.");
  const rows = [
    { i: Phone, t: "Phone", v: telUrl ? <a className="hover:underline" href={telUrl}>+{site.phone}</a> : <Edit>Phone number</Edit> },
    { i: Mail, t: "Email", v: site.email ? <a className="break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a> : <Edit>Email address</Edit> },
    { i: Clock, t: "Opening hours", v: site.hours.length ? site.hours.map((h) => <div key={h.days}>{h.days}: {h.time}</div>) : <Edit>Days and times</Edit> },
    { i: MapPin, t: "Clinic", v: <address>{addressLines.map((l) => <div key={l}>{l}</div>)}</address> },
  ].filter((r) => site.showPlaceholders || !["Phone", "Email", "Opening hours"].includes(r.t) || (r.t === "Phone" ? site.phone : r.t === "Email" ? site.email : site.hours.length));
  return (
    <>
      <section id="book" className="relative isolate overflow-hidden pb-24 pt-32 md:pt-40"><Aurora />
        <Vert className="left-[2%] top-[62%] w-24 text-teal/8 md:w-36" />
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div><Words as="h1" hero className="h1">Book your visit</Words><p data-hero className="lead mt-6">Choose a day and time that suits you. We will confirm it with you on WhatsApp.</p>
            <dl data-hero className="mt-10 space-y-6">{rows.map((r) => <div key={r.t} className="flex gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-teal shadow-soft"><r.i size={22} strokeWidth={1.7} aria-hidden /></span><div><dt className="text-sm text-soft">{r.t}</dt><dd className="font-medium">{r.v}</dd></div></div>)}</dl>
            <div data-hero className="mt-9">{wa ? <Cta href={wa} kind="ghost"><MessageCircle size={20} aria-hidden />Chat on WhatsApp</Cta> : <Edit>WhatsApp button appears with your number</Edit>}</div></div>
          <div data-hero className="glass self-start rounded-[34px] p-6 md:p-10"><h2 className="mb-7 text-3xl">Appointment request</h2><BookingForm /></div>
        </div>
      </section>
      <section className="wrap pt-20"><div className="mb-9 flex flex-wrap items-end justify-between gap-6"><Words className="h2">Find the clinic</Words><div data-reveal className="row"><Cta href={directionsUrl}>Get directions</Cta><Cta href={listingUrl} kind="ghost">Open in Google Maps</Cta></div></div><div data-reveal><MapCard /></div></section>
      <section className="wrap sec grid gap-10 lg:grid-cols-[2fr_3fr]"><Words className="h2">Questions people ask first</Words><div data-reveal className="faq">{faqs.map((f) => <details key={f.q} name="faq"><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></section>
      <FinalCta title="Take the first step today" text="A short visit is often enough to understand what is going on." />
    </>
  );
}
