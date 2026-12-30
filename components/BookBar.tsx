"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { directionsUrl, telUrl } from "@/lib/site";

/** Keeps booking one tap away on phones. */
export function BookBar() {
  if (usePathname() === "/contact") return null;
  return (
    <div className="glass fixed inset-x-3 bottom-3 z-30 grid grid-cols-[1.5fr_1fr] gap-2 rounded-full p-1.5 md:hidden">
      <Link className="btn !min-h-12 !px-3" href="/contact#book">Book Appointment</Link>
      {telUrl ? <a className="btn ghost !min-h-12 !px-3" href={telUrl}>Call</a> : <a className="btn ghost !min-h-12 !px-3" href={directionsUrl} target="_blank" rel="noreferrer">Directions</a>}
    </div>
  );
}
