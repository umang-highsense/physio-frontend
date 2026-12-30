import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, HandHeart, House, MapPin, MessageCircle, Search } from "lucide-react";
import { Aurora, Cta, Edit, FinalCta, Vert, Words } from "@/components/bits";
import { Compare } from "@/components/Compare";
import { Measure } from "@/components/Measure";
import { Tilt } from "@/components/Motion";
import { Testimonials } from "@/components/Testimonials";
import { photos } from "@/lib/photos";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const featured = ["back-neck", "sports", "joint", "neurological"].map((id) => services.find((s) => s.id === id)!);
const tones = ["bg-mint", "bg-sky", "bg-beige", "bg-mist"];
const reasons = [
  { icon: MessageCircle, t: "Plain words", d: "You hear what is wrong and what we suggest without the jargon, and you can ask anything." },
  { icon: HandHeart, t: "At your pace", d: "Treatment starts gently. You can ask to slow down or stop at any time." },
  { icon: House, t: "Care that goes home with you", d: "You leave with a few exercises you have practised, so progress continues between visits." },
];

export default function Home() {
  const stats = site.stats.filter((s) => s.value !== null || site.showPlaceholders);
  const story = site.story;
  return (
    <>
      <section className="relative isolate overflow-hidden pb-24 pt-28 md:pt-32">
        <Aurora />
        <Vert className="left-[46%] top-[17%] hidden w-16 text-teal/12 lg:block" />
        <Vert className="bottom-[16%] left-[3%] w-24 text-teal/8" delay={-4} />
        <div className="wrap grid items-center gap-12 md:grid-cols-[1.06fr_1fr] md:gap-8 lg:gap-12">
          <div>
            <Words as="h1" hero className="h1">{"Move Better.\nFeel Better.\nLive Better."}</Words>
            <p data-hero className="lead mt-7 max-w-[46ch]">Physio Joy is a physiotherapy clinic in Mota Varachha, Surat. We find the cause of your pain, treat it by hand and with exercise, and help you stay well.</p>
            <div data-hero className="row mt-9"><Cta href="/contact#book" arrow>Book an Appointment</Cta><Cta href="/services" kind="ghost">Explore Services</Cta></div>
          </div>
          <div data-hero className="relative">
            <div className="relative aspect-[1/1.04] overflow-hidden rounded-[40px_40px_40px_150px] shadow-soft">
              <Image src={photos.raise} alt="A physiotherapist guiding a leg raise with a resistance band" fill sizes="(max-width: 767px) 100vw, 600px" preload placeholder="blur" className="object-cover" />
              <Measure joint={[240, 450]} from={[700, 458]} to={[715, 232]} tag={[528, 70]} label="Leg lift" start={0} end={26} radius={210} />
            </div>
            <div className="glass absolute -bottom-10 right-0 flex max-w-[330px] items-center gap-4 rounded-[24px] p-4 pr-6 md:-right-3 lg:right-auto lg:-left-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal text-white"><ClipboardCheck size={24} strokeWidth={1.7} aria-hidden /></span>
              <p className="leading-snug"><strong className="font-semibold">Your first visit</strong><br /><span className="text-[.95rem] text-soft">We talk, test how you move and agree a plan.</span></p>
            </div>
          </div>
        </div>
      </section>

      {stats.length > 0 && <section className="wrap pt-16">
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">{stats.map((s) => (
          <div key={s.label} data-reveal className="border-l-2 border-mint pl-6">
            <dd className="font-display text-5xl font-semibold tracking-tighter text-teal tabular-nums md:text-6xl">{s.value !== null ? <><span data-count={s.value}>{s.value}</span>{s.suffix}</> : <span className="text-[#a9c9c1]">00{s.suffix}</span>}</dd>
            <dt className="mt-2 text-soft">{s.label}</dt>{s.value === null && <dd className="mt-2 text-sm"><Edit>Add number</Edit></dd>}
          </div>))}</dl>
      </section>}

      <section className="wrap sec">
        <div className="flex flex-wrap items-end justify-between gap-6"><Words className="h2 max-w-[14ch]">Treatment built around your problem</Words><div data-reveal><Cta href="/services" kind="ghost" arrow>All 9 services</Cta></div></div>
        <div className="mt-12 space-y-6">{featured.map((s, i) => (
          <div key={s.id} className="lg:sticky lg:top-28">
            <article data-stack className={`group grid origin-top overflow-hidden rounded-[36px] ${tones[i]} md:grid-cols-2`}>
              <div className="flex flex-col justify-center p-8 md:p-14">
                <s.icon size={44} strokeWidth={1.5} className="text-teal" aria-hidden />
                <h3 className="mt-6 text-3xl md:text-[2.5rem]">{s.name}</h3><p className="mt-4 max-w-[42ch] text-lg text-soft">{s.short}</p>
                <Link href={`/services#${s.id}`} className="mt-8 inline-flex w-fit items-center gap-2 border-b-2 border-teal pb-1 font-semibold text-teal transition-all hover:gap-4">See how it works <ArrowRight size={18} aria-hidden /></Link>
              </div>
              <div className="relative min-h-[260px] overflow-hidden md:min-h-[440px]"><Image src={s.photo} alt={s.alt} fill sizes="(max-width: 767px) 100vw, 600px" placeholder="blur" style={{ objectPosition: s.position }} className="object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-105" /></div>
            </article>
          </div>))}</div>
      </section>

      <section className="sec relative isolate overflow-hidden"><Aurora />
        <div className="wrap">
          <Words className="h2 max-w-[16ch]">Why choose Physio Joy</Words>
          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
            <div data-reveal className="lg:col-span-2 lg:row-span-2"><Tilt max={3} className="grid h-full overflow-hidden rounded-[32px] bg-deep text-white md:grid-cols-2">
              <div className="flex flex-col justify-end p-8 md:p-11"><Search size={38} strokeWidth={1.5} className="text-mint" aria-hidden /><h3 className="mt-6 text-3xl md:text-4xl">We look for the cause first</h3><p className="mt-4 text-white/85">The sore spot is not always where the problem starts. Every plan begins with a check of how you move, how strong you are and what you want to get back to.</p></div>
              <div className="relative min-h-[300px]"><Image src={photos.check} alt="A physiotherapist testing how far a knee bends" fill sizes="(max-width: 767px) 100vw, 400px" placeholder="blur" className="object-cover" /></div>
            </Tilt></div>
            {reasons.map((r, i) => <div key={r.t} data-reveal className={i === 2 ? "lg:col-span-2" : ""}><Tilt className="glass h-full rounded-[32px] p-8"><r.icon size={32} strokeWidth={1.6} className="text-teal" aria-hidden /><h3 className="mt-5 text-2xl">{r.t}</h3><p className="mt-3 text-soft">{r.d}</p></Tilt></div>)}
            <div data-reveal><Tilt className="h-full rounded-[32px] bg-beige p-8"><MapPin size={32} strokeWidth={1.6} className="text-teal" aria-hidden /><h3 className="mt-5 text-2xl">Easy to find</h3><p className="mt-3 text-soft">Opposite the CNG pump at Sudama Chowk, Mota Varachha.</p></Tilt></div>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end"><Words className="h2 max-w-[13ch]">Before and after recovery</Words>
          <div data-reveal>{story.quote ? <blockquote className="lead">“{story.quote}” <span className="mt-3 block font-semibold text-ink">{story.name}, {story.condition}</span></blockquote>
            : <><p className="lead">Drag across the photo, from sitting in pain to moving again. The photos show a model.</p><p className="mt-4"><Edit>Add a real recovery story, with the patient&apos;s permission</Edit></p></>}</div></div>
        <div data-reveal><Compare /></div>
      </section>

      {(site.testimonials.length > 0 || site.showPlaceholders) && <section className="wrap pb-24 md:pb-32">
        <div className="relative isolate grid gap-10 overflow-hidden rounded-[36px] p-5 md:p-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><Aurora />
          <div className="p-3"><Words className="h2">What patients say</Words><p data-reveal className="lead mt-5">Recovery feels different for everyone. These are their words.</p></div>
          <div data-reveal><Testimonials /></div></div>
      </section>}

      <FinalCta title="Ready to move better?" text="Tell us what hurts and when you are free. We will find you a time." />
    </>
  );
}
