"use client";
import { useState } from "react";
import { mapEmbedUrl } from "@/lib/site";

export function MapCard() {
  const [ready, setReady] = useState(false);
  return (
    <div className={`h-[440px] overflow-hidden rounded-[28px] bg-mist ${ready ? "" : "animate-pulse"}`}>
      <iframe src={mapEmbedUrl} title="Map showing the clinic at Sudama Chowk, Mota Varachha" loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setReady(true)} allowFullScreen
        className={`size-full border-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
