"use client";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { conditions } from "@/lib/conditions";
import { site, whatsappUrl } from "@/lib/site";

const options = [...conditions.map((c) => ({ id: c.id, name: c.name })), { id: "weight", name: "Weight loss" }, { id: "other", name: "Something else" }];

export function ContactForm() {
  const [topic, setTopic] = useState("");
  const [link, setLink] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("for");
    if (options.some((o) => o.id === id)) setTopic(id!);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      `Hello ${site.shortName}, I would like to book a visit.`,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `For: ${options.find((o) => o.id === topic)?.name}`,
      `Best time: ${f.get("time")}`,
      f.get("note") && `Details: ${f.get("note")}`,
    ].filter(Boolean).join("\n");
    const url = whatsappUrl(text);
    setLink(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={submit}>
      {!site.phone && (
        <p className="notice" role="status">Online booking opens soon. For now, please visit the centre at {site.address.unit}, Sudama Chowk.</p>
      )}
      <fieldset disabled={!site.phone}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+ \-]{10,16}" title="Enter a 10-digit mobile number" /></label>
        <label>What do you need help with?
          <select required value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="" disabled>Choose one</option>
            {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </label>
        <label>Best time for you
          <select name="time" defaultValue="Any time"><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
        </label>
        <label className="full">Anything we should know? (optional)<textarea name="note" rows={3} /></label>
        <button className="btn full" type="submit">Send on WhatsApp</button>
      </fieldset>
      {link && (
        <motion.p className="notice" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          WhatsApp should now be open with your message. Press send there to reach us. <a href={link} target="_blank" rel="noreferrer">Open it again</a>
        </motion.p>
      )}
    </form>
  );
}
