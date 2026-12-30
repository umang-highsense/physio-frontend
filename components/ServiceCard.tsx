import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/lib/services";
import { Tilt } from "./Motion";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article id={s.id} data-reveal className="h-full scroll-mt-28">
      <Tilt className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-soft">
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image src={s.photo} alt={s.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 390px" placeholder="blur" style={{ objectPosition: s.position }} className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-107" />
          <span className="glass absolute bottom-4 left-4 grid size-14 place-items-center rounded-2xl text-teal transition-transform duration-500 ease-out-soft group-hover:-rotate-6 group-hover:scale-110"><s.icon size={27} strokeWidth={1.7} aria-hidden /></span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="text-[1.4rem]">{s.name}</h3>
          <p className="mt-3 text-soft">{s.text}</p>
          <ul className="mb-7 mt-5 space-y-2">{s.benefits.map((b) => <li key={b} className="flex gap-3"><Check size={20} className="mt-1 shrink-0 text-teal" aria-hidden />{b}</li>)}</ul>
          <Link href={`/contact?service=${s.id}#book`} aria-label={`Book ${s.name}`} className="btn mt-auto self-start">Book Now <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
        </div>
      </Tilt>
    </article>
  );
}
