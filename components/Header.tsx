"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/physiotherapy", label: "Physiotherapy" },
  { href: "/weight-loss", label: "Weight loss" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M8 30A22 22 0 0 1 30 8" /><path d="M8 30H32M8 30L25 13" /><circle cx="8" cy="30" r="4" />
    </svg>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  const items = (where: string) => links.map((l) => {
    const active = path === l.href;
    return (
      <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
        {l.label}
        {active && <motion.span layoutId={`nav-${where}`} className="nav-line" />}
      </Link>
    );
  });

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <Logo /><span>Joy Advance<small>Physio & Weightloss Centre</small></span>
        </Link>
        <nav className="nav" aria-label="Main">{items("top")}<Link className="btn small" href="/contact#book">Book a visit</Link></nav>
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" className="menu" aria-label="Mobile" initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
            <div className="wrap">{items("menu")}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
