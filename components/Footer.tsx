import Link from "next/link";
import { credits } from "@/lib/photos";
import { services } from "@/lib/services";
import { addressLines, site, telUrl } from "@/lib/site";
import { Edit } from "./bits";
import { Brand } from "./Header";

const icons: Record<string, React.ReactNode> = {
  Instagram: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><path d="M16.6 7.4v.01" /></>,
  Facebook: <path d="M14 20v-7h2.6l.4-3H14V8.4c0-.9.4-1.4 1.5-1.4H17V4.3C16.6 4.2 15.8 4 14.9 4 12.5 4 11 5.4 11 8v2H8.5v3H11v7" />,
  YouTube: <><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10.5 9.500L14.5 12L10.5 14.500Z" /></>,
};

export function Footer() {
  const link = "inline-block py-1.5 text-white/80 transition hover:translate-x-1 hover:text-white";
  return (
    <footer className="rounded-t-[36px] bg-deep pb-28 pt-16 text-white md:pb-10 md:pt-20">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_.8fr_1.4fr_1.3fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-[34ch] text-white/80">{site.description}</p>
          <ul className="mt-6 flex gap-3">
            {Object.entries(site.social).map(([name, url]) => {
              const icon = <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
              if (url) return <li key={name}><a href={url} target="_blank" rel="noreferrer" aria-label={name} className="grid size-12 place-items-center rounded-full border border-white/30 transition hover:bg-mint hover:text-deep">{icon}</a></li>;
              return site.showPlaceholders && <li key={name}><span title={`Add your ${name} link`} className="grid size-12 place-items-center rounded-full border border-dashed border-white/50 text-white/60">{icon}<span className="sr-only">{name} link not added yet</span></span></li>;
            })}
          </ul>
        </div>
        <nav aria-label="Quick links"><h2 className="mb-3 text-lg tracking-tight">Explore</h2><ul>
          {[["/", "Home"], ["/about", "About Us"], ["/services", "Services"], ["/contact", "Contact"]].map(([h, t]) => <li key={h}><Link className={link} href={h}>{t}</Link></li>)}</ul></nav>
        <nav aria-label="Services"><h2 className="mb-3 text-lg tracking-tight">Services</h2><ul>
          {services.map((s) => <li key={s.id}><Link className={link} href={`/services#${s.id}`}>{s.name}</Link></li>)}</ul></nav>
        <div><h2 className="mb-3 text-lg tracking-tight">Visit us</h2>
          <address className="space-y-1 text-white/80">{addressLines.map((l) => <div key={l}>{l}</div>)}</address>
          <p className="mt-4">{telUrl ? <a className={link} href={telUrl}>+{site.phone}</a> : <Edit>Phone number</Edit>}</p>
          <p className="mt-2">{site.email ? <a className={link} href={`mailto:${site.email}`}>{site.email}</a> : <Edit>Email address</Edit>}</p>
        </div>
      </div>
      <div className="wrap mt-14 border-t border-white/20 pt-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} Physio Joy. This website gives general information and does not replace an examination by a physiotherapist or doctor.</p>
        <details className="mt-3"><summary className="w-fit py-1.5">Photo credits</summary>
          <p className="mt-2 max-w-[95ch]">Photos show models, not patients or staff of this clinic. By Nenad Stojkovic (Shixart1985), <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, resized and cropped: {credits.map((c, i) => <span key={c.url}>{i > 0 && ", "}<a className="underline" href={c.url}>{c.what}</a></span>)}. Other photos are public domain (CC0), from StockSnap and rawpixel.</p>
        </details>
      </div>
    </footer>
  );
}
