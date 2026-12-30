"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Magnetic, pauseScroll } from "./Motion";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About Us" }, { href: "/services", label: "Services" }, { href: "/contact", label: "Contact" }];

export function Brand({ className = "" }: { className?: string }) {
  return <span className={`flex items-center gap-2.5 whitespace-nowrap font-display text-xl font-semibold tracking-tight ${className}`}><i className="mark h-10" aria-hidden="true" />PHYSIO JOY</span>;
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [down, setDown] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setDown(scrollY > 24);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    pauseScroll(true); document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = () => innerWidth >= 1024 && setOpen(false);
    addEventListener("keydown", key); addEventListener("resize", wide);
    return () => { pauseScroll(false); document.body.style.overflow = ""; removeEventListener("keydown", key); removeEventListener("resize", wide); };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 -mb-[88px] h-[88px]">
      <div className="wrap flex h-full items-center">
        <div className={`relative z-10 flex w-full items-center justify-between rounded-full py-2 pl-4 pr-2 transition-all duration-500 ease-out-soft ${down && !open ? "glass" : "border border-transparent"}`}>
          <Link href="/" aria-label="Physio Joy, home" onClick={() => setOpen(false)}><Brand className={open ? "text-white" : "text-teal"} /></Link>
          <nav aria-label="Main" className="hidden lg:flex" onPointerLeave={() => setHover(null)}>
            {links.map((l) => {
              const active = path === l.href;
              return (
                <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} onPointerEnter={() => setHover(l.href)}
                  className={`relative px-5 py-2.5 transition-colors ${active ? "font-semibold text-teal" : "font-medium text-soft hover:text-ink"}`}>
                  {(hover ?? path) === l.href && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-mint/60" />}
                  <span className="relative">{l.label}</span>
                  {active && <motion.span layoutId="nav-dot" className="absolute inset-x-5 bottom-1 h-[3px] rounded-full bg-teal" />}
                </Link>
              );
            })}
          </nav>
          <div className="hidden lg:block"><Magnetic><Link className="btn !min-h-[46px]" href="/contact#book">Book Appointment</Link></Magnetic></div>
          <button className={`relative grid size-12 place-items-center rounded-full lg:hidden ${open ? "bg-white/15 text-white" : "bg-teal text-white"}`} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <i className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label="Mobile" className="fixed inset-0 flex flex-col justify-center gap-1 bg-deep px-8 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 52px) 44px)" }} animate={{ clipPath: "circle(150% at calc(100% - 52px) 44px)" }} exit={{ clipPath: "circle(0% at calc(100% - 52px) 44px)" }} transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
            {[...links, { href: "/contact#book", label: "Book Appointment" }].map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 + i * 0.06, duration: 0.5 }}>
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={path === l.href ? "page" : undefined}
                  className={`block py-3 font-display text-4xl font-semibold tracking-tight ${path === l.href ? "text-mint underline decoration-4 underline-offset-8" : "text-white"}`}>{l.label}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
