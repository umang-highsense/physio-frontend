import Link from "next/link";
import { Compare } from "@/components/Compare";
import { GrowPhoto } from "@/components/GrowPhoto";
import { Measure } from "@/components/Measure";
import { Spine3D } from "@/components/Spine3D";
import { Statement } from "@/components/Statement";
import { Story } from "@/components/Story";
import { Strips } from "@/components/Strips";
import { Photo, Reveal } from "@/components/ui";
import { photos } from "@/lib/photos";
import { directionsUrl, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{["Move", "freely", "again."].map((w, i) => <span key={w} className="rise"><span style={{ animationDelay: `${0.1 + i * 0.12}s` }}>{w}</span></span>)}</h1>
          <p className="lead">Physiotherapy, stroke rehabilitation and guided weight loss at Sudama Chowk, Mota Varachha.</p>
          <div className="row">
            <Link className="btn" href="/contact#book">Book a visit</Link>
            <a className="btn ghost" href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>
          <p className="gu" lang="gu">હલનચલનનો આનંદ</p>
        </div>
        <Photo className="hero-photo" src={photos.raise} alt="A physiotherapist guiding a leg raise with a resistance band" sizes="(max-width: 900px) 100vw, 60vw" preload>
          <Measure joint={[240, 450]} from={[700, 458]} to={[715, 232]} tag={[560, 352]} label="Leg lift" start={0} end={26} radius={250} />
        </Photo>
      </section>

      <section className="wrap sec"><Statement /></section>

      <section className="sec tint"><div className="wrap">
        <Reveal><h2>Look inside your back</h2></Reveal>
        <Spine3D />
      </div></section>

      <section className="wrap sec">
        <Reveal><h2>How treatment works</h2></Reveal>
        <Story />
      </section>

      <section className="sec tint"><div className="wrap">
        <Reveal><h2>What brings you in?</h2><p className="lead">Choose one to see an exercise for it and why it helps.</p></Reveal>
        <Strips />
      </div></section>

      <section className="wrap sec">
        <Reveal><h2>From this, to this</h2><p className="lead">Drag across the photo. Getting back to what you enjoy is the point of treatment.</p></Reveal>
        <Compare />
      </section>

      <section className="wide">
        <GrowPhoto src={photos.park} alt="A smiling woman warming up in a park" position="60% 30%" />
        <Reveal className="wide-card">
          <h2>Lose 1 kg. Your knee feels 4.</h2>
          <p>Weight and joint pain feed each other. It hurts to move, so you move less. We plan both together, so exercise does not cost you your knees.</p>
          <Link className="btn" href="/weight-loss">See how weight loss works</Link>
          <p className="fine">Average knee load per step, Messier et al., 2005.</p>
        </Reveal>
      </section>

      <section className="wrap sec center"><Reveal>
        <h2>Find us opposite the CNG pump</h2>
        <p className="lead">{site.address.unit}, Sudama Chowk, Mota Varachha, Surat {site.address.pin}</p>
        <div className="row"><Link className="btn" href="/contact#book">Book a visit</Link>
          <a className="btn ghost" href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a></div>
      </Reveal></section>
    </>
  );
}
