import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { MapCard } from "@/components/MapCard";
import { Photo, Reveal } from "@/components/ui";
import { photos } from "@/lib/photos";
import { directionsUrl, listingUrl, site, telUrl, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Contact and directions", description: "Visit 316/317 Platinum Point, opposite the CNG pump, Sudama Chowk, Mota Varachha, Surat." };

export default function Page() {
  const a = site.address;
  return (
    <>
      <section className="wrap top with-photo"><div><h1>Come and see us.</h1>
        <p className="lead">Tell us what is wrong in a few words and we will find you a time.</p></div>
        <Photo src={photos.couple} alt="An older couple enjoying a walk in the park" sizes="(max-width: 900px) 100vw, 560px" position="50% 40%" preload /></section>
      <section id="book" className="wrap contact">
        <Reveal><h2>Book a visit</h2><ContactForm /></Reveal>
        <Reveal delay={0.1} className="where">
          <h2>Where we are</h2>
          <div className="pin-row">
            <svg className="pin" viewBox="0 0 48 64" aria-hidden="true"><ellipse cx="24" cy="59" rx="11" ry="3.5" /><g><path d="M24 55C24 55 43 34 43 21A19 19 0 0 0 5 21C5 34 24 55 24 55Z" /><circle cx="24" cy="21" r="7" /></g></svg>
            <address><strong>{a.unit}</strong><br />{a.landmark}<br />{a.area}, {a.city}, {a.state} {a.pin}</address>
          </div>
          {site.hours.length > 0 && <dl className="hours">{site.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>}
          <div className="row">
            {telUrl && <a className="btn" href={telUrl}>Call us</a>}
            {telUrl && <a className="btn ghost" href={whatsappUrl("Hello, I have a question.")} target="_blank" rel="noreferrer">WhatsApp</a>}
            <a className={telUrl ? "btn ghost" : "btn"} href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn ghost" href={listingUrl} target="_blank" rel="noreferrer">Google listing</a>
          </div>
          <MapCard />
        </Reveal>
      </section>
    </>
  );
}
