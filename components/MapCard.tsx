"use client";
import { useState } from "react";
import { mapEmbedUrl } from "@/lib/site";

export function MapCard() {
  const [ready, setReady] = useState(false);
  return (
    <div className="map" data-ready={ready}>
      <iframe src={mapEmbedUrl} title="Map showing the centre at Sudama Chowk, Mota Varachha" loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" onLoad={() => setReady(true)} allowFullScreen />
    </div>
  );
}
