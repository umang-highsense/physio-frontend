import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Pencil } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Magnetic } from "./Motion";

/** Headline split into words, so each can rise into place. Screen readers still read a normal sentence. */
export function Words({ children, as: Tag = "h2", className = "h2", hero }: { children: string; as?: "h1" | "h2"; className?: string; hero?: boolean }) {
  return (
    <Tag className={className} data-words={hero ? "hero" : ""}>
      {children.split("\n").map((line, l) => (
        <span key={l} className={children.includes("\n") ? "block" : undefined}>
          {line.split(" ").map((w, i) => <span key={i}><span className="w"><span>{w}</span></span>{" "}</span>)}
        </span>
      ))}
    </Tag>
  );
}

export function Cta({ href, children, kind = "", arrow }: { href: string; children: ReactNode; kind?: "" | "ghost" | "light"; arrow?: boolean }) {
  const inner = <>{children}{arrow && <ArrowRight size={18} aria-hidden />}</>;
  return <Magnetic>{/^(https?:|tel:|mailto:)/.test(href)
    ? <a className={`btn ${kind}`} href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{inner}</a>
    : <Link className={`btn ${kind}`} href={href}>{inner}</Link>}</Magnetic>;
}

/** Marks real information that the clinic still has to add. */
export function Edit({ children }: { children: ReactNode }) {
  return site.showPlaceholders ? <span className="edit"><Pencil size={14} aria-hidden />{children}</span> : null;
}

export function Aurora({ dark }: { dark?: boolean }) {
  return <div className={`aurora ${dark ? "dark" : ""}`} aria-hidden="true"><i /></div>;
}

/** One vertebra from the logo, used as the floating decoration. */
export function Vert({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return <svg className={`vert ${className}`} style={{ animationDelay: `${delay}s` }} viewBox="-36 -24 72 52" aria-hidden="true"><path d="M-22 -9L0 6L22 -9M0 6V13" /></svg>;
}

/** A photo that moves slightly slower than the page. */
export function ParallaxPhoto({ src, alt, sizes, className = "", amount = 7, position, preload, children }: { src: StaticImageData; alt: string; sizes: string; className?: string; amount?: number; position?: string; preload?: boolean; children?: ReactNode }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div data-parallax={amount} className="absolute inset-x-0 -inset-y-[12%]">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} placeholder="blur" className="object-cover" style={{ objectPosition: position }} />
      </div>
      {children}
    </div>
  );
}

export function FinalCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="wrap pb-20 md:pb-28">
      <div className="relative isolate overflow-hidden rounded-[36px] px-6 py-20 text-center text-white md:py-28">
        <Aurora dark />
        <Vert className="left-[6%] top-[16%] w-20 text-mint/25 md:w-32" />
        <Vert className="bottom-[12%] right-[7%] w-24 text-mint/20 md:w-40" delay={-3} />
        <Words className="h2 mx-auto max-w-[17ch]">{title}</Words>
        <p data-reveal className="mx-auto mt-5 max-w-[48ch] text-lg text-white/85">{text}</p>
        <div data-reveal className="row mt-9 justify-center"><Cta href="/contact#book" kind="light" arrow>Book an Appointment</Cta></div>
      </div>
    </section>
  );
}
