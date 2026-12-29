"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { conditions, opening } from "@/lib/conditions";

export function Strips() {
  const [on, setOn] = useState(0);
  return (
    <ul className="strips">
      {conditions.map((c, i) => (
        <li key={c.id} data-on={i === on} onPointerEnter={() => setOn(i)}>
          <Link href={`/physiotherapy#${c.id}`} onFocus={() => setOn(i)} onClick={() => { opening.id = c.id; }}>
            <ViewTransition name={`cond-${c.id}`} share="morph" default="none">
              <Image src={c.photo} alt="" fill sizes="(max-width: 760px) 50vw, 480px" placeholder="blur" />
            </ViewTransition>
            <span className="strip-text"><strong>{c.name}</strong><span>{c.short}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
