"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { directionsUrl, telUrl } from "@/lib/site";

/** Keeps booking one tap away on phones. */
export function BookBar() {
  if (usePathname() === "/contact") return null;
  return (
    <div className="bookbar">
      <Link className="btn" href="/contact#book">Book a visit</Link>
      {telUrl ? <a className="btn ghost" href={telUrl}>Call</a>
        : <a className="btn ghost" href={directionsUrl} target="_blank" rel="noreferrer">Directions</a>}
    </div>
  );
}
