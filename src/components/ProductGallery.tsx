"use client";

import Image from "next/image";
import { useState } from "react";
import type { Watch } from "@/lib/watches";

export default function ProductGallery({ watch }: { watch: Watch }) {
  const images = [watch.image, ...(watch.gallery ?? [])];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const scale = zoom ? 2 : 1;
  const origin = zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%";

  return (
    <div>
      <div
        className="relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-graphite"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <div
          className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-lux)]"
          style={{ transform: `scale(${scale})`, transformOrigin: origin }}
        >
          <Image
            src={images[active]}
            alt={active === 0 ? watch.imageAlt : `${watch.brand} ${watch.model}, photo ${active + 1}`}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/70 px-3 py-1 text-[0.6rem] tracking-[0.3em] text-mist uppercase backdrop-blur">
          Hover to zoom
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3" role="tablist" aria-label="Photos">
          {images.map((src, i) => (
            <button
              key={src}
              role="tab"
              aria-selected={active === i}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden border bg-graphite transition-colors ${
                active === i ? "border-gold" : "border-line hover:border-smoke"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
