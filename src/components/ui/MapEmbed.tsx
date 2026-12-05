"use client";

import { useState } from "react";
import { mapEmbedSrc } from "@/lib/contact";

export function MapEmbed({ query, title, loadingLabel }: { query: string; title: string; loadingLabel: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-hairline bg-surface md:aspect-[16/10]">
      {!loaded && (
        <p role="status" className="absolute inset-0 flex animate-pulse items-center justify-center text-sm text-ink">
          {loadingLabel}
        </p>
      )}
      <iframe
        src={mapEmbedSrc(query)}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
