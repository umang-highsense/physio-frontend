"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { services } from "@/lib/services";
import { addressLines, whatsappUrl } from "@/lib/site";

const names = ["name", "phone", "email", "date", "time", "service"] as const;
type Name = (typeof names)[number];
type Values = Record<Name, string>;
const times = ["Morning", "Afternoon", "Evening"];
const blank: Values = { name: "", phone: "", email: "", date: "", time: "", service: "" };
const isoDay = (d: Date) => d.toLocaleDateString("en-CA");

const rules: Record<Name, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? "Enter your full name." : ""),
  phone: (v) => (/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a 10-digit mobile number."),
  email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Check the email address. It should look like name@example.com."),
  date: (v) => (!v ? "Choose a date." : v < isoDay(new Date()) ? "Choose today or a later date." : ""),
  time: (v) => (v ? "" : "Choose a time of day."),
  service: (v) => (v ? "" : "Choose a treatment, or pick 'Not sure yet'."),
};

export function BookingForm() {
  const [v, setV] = useState<Values>(blank);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [state, setState] = useState<"idle" | "busy" | "sent" | "closed">("idle");
  const [link, setLink] = useState("");
  const [today, setToday] = useState("");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setToday(isoDay(new Date()));
    const id = new URLSearchParams(location.search).get("service");
    if (services.some((s) => s.id === id)) setV((o) => ({ ...o, service: id! }));
  }, []);

  const change = (n: Name, value: string) => { setV((o) => ({ ...o, [n]: value })); if (errors[n]) setErrors((e) => ({ ...e, [n]: rules[n](value) })); };
  const field = (n: Name, label: string, control: (p: object) => ReactNode, wide = false) => (
    <div className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`f-${n}`}>{label}</label>
      {control({ id: `f-${n}`, name: n, value: v[n], "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `e-${n}` : undefined,
        onChange: (e: { target: { value: string } }) => change(n, e.target.value), onBlur: () => v[n] && setErrors((e) => ({ ...e, [n]: rules[n](v[n]) })) })}
      {errors[n] && <span id={`e-${n}`} className="err">{errors[n]}</span>}
    </div>
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = Object.fromEntries(names.map((n) => [n, rules[n](v[n])]).filter(([, m]) => m)) as Partial<Values>;
    setErrors(found);
    const bad = names.find((n) => found[n]);
    if (bad) { form.current?.querySelector<HTMLElement>(`#f-${bad}`)?.focus(); return; }
    const service = services.find((s) => s.id === v.service)?.name ?? "Not sure yet";
    const day = new Date(`${v.date}T00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    const url = whatsappUrl([`Hello Physio Joy, I would like to book an appointment.`, `Name: ${v.name.trim()}`, `Phone: ${v.phone.trim()}`, v.email.trim() && `Email: ${v.email.trim()}`, `Treatment: ${service}`, `Preferred time: ${day}, ${v.time.toLowerCase()}`].filter(Boolean).join("\n"));
    if (!url) { setState("closed"); return; }
    window.open(url, "_blank", "noopener"); // must run inside the click, or browsers block it
    setLink(url); setState("busy");
    setTimeout(() => setState("sent"), 700);
  };

  if (state === "sent") return (
    <motion.div role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="grid min-h-[420px] place-content-center justify-items-center text-center">
      <CircleCheck size={68} strokeWidth={1.4} className="text-teal" aria-hidden />
      <h3 className="mt-5 text-3xl">One last step</h3>
      <p className="mt-3 max-w-[38ch] text-soft">Your request is written and waiting in WhatsApp. Press send there, and we will reply to confirm your time.</p>
      <div className="row mt-7 justify-center"><a className="btn" href={link} target="_blank" rel="noreferrer">Open WhatsApp again</a><button className="btn ghost" onClick={() => { setV(blank); setState("idle"); }}>New request</button></div>
    </motion.div>
  );

  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {field("name", "Full name", (p) => <input {...p} autoComplete="name" />, true)}
      {field("phone", "Phone number", (p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" />)}
      {field("email", "Email (optional)", (p) => <input {...p} type="email" autoComplete="email" />)}
      {field("date", "Preferred date", (p) => <input {...p} type="date" min={today} />)}
      {field("time", "Preferred time", (p) => <select {...p}><option value="" disabled>Choose</option>{times.map((t) => <option key={t}>{t}</option>)}</select>)}
      {field("service", "Treatment type", (p) => <select {...p}><option value="" disabled>Choose</option>{services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}<option value="unsure">Not sure yet</option></select>, true)}
      <AnimatePresence>{state === "closed" && (
        <motion.p role="alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl bg-[#fdeeea] p-4 text-[#7d2413] sm:col-span-2">
          <CircleAlert className="mt-0.5 shrink-0" aria-hidden /><span><strong className="font-semibold">Your request was not sent.</strong> Online booking is not open yet. Please visit us at {addressLines[0]}, Sudama Chowk.</span></motion.p>)}
      </AnimatePresence>
      <button className="btn sm:col-span-2" type="submit" disabled={state === "busy"}>{state === "busy" ? <><LoaderCircle className="animate-spin" size={20} aria-hidden /> Opening WhatsApp</> : "Book an Appointment"}</button>
      <p className="fine sm:col-span-2">This opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
    </form>
  );
}
