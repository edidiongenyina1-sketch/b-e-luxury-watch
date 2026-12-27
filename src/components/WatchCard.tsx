import Image from "next/image";
import Link from "next/link";
import { WishlistButton } from "./StoreButtons";
import type { Watch } from "@/lib/watches";
import { formatNaira } from "@/lib/format";

export default function WatchCard({ watch }: { watch: Watch }) {
  return (
    <Link href={`/watch/${watch.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-graphite to-onyx">
        <Image
          src={watch.image}
          alt={watch.imageAlt}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 border border-line/80 bg-white/70 px-2.5 py-1 text-[0.6rem] tracking-[0.2em] text-mist uppercase backdrop-blur">
          {watch.category}
        </span>
        <WishlistButton slug={watch.slug} className="absolute top-4 right-4" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.65rem] tracking-[0.28em] text-gold uppercase">{watch.brand}</p>
          <h3 className="mt-1.5 font-serif text-xl leading-snug text-ivory transition-colors group-hover:text-gold-soft">
            {watch.model}
          </h3>
          <p className="mt-1 text-xs text-smoke">{watch.subtitle}</p>
        </div>
        <p className="shrink-0 pt-5 text-sm text-ivory">{formatNaira(watch.price)}</p>
      </div>
    </Link>
  );
}
