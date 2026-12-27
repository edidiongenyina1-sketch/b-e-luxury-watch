import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import WatchCard from "@/components/WatchCard";
import Reveal from "@/components/Reveal";
import { AddToBagButton, WishlistButton } from "@/components/StoreButtons";
import { LoupeIcon, PlusIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { discount, getWatch, relatedWatches, watches } from "@/lib/watches";
import { formatNaira } from "@/lib/format";
import { PHONE_DISPLAY, WARRANTY_MONTHS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return watches.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = getWatch((await params).slug);
  if (!w) return {};
  return {
    title: `${w.brand} ${w.model}`,
    description: `${w.brand} ${w.model}. ${formatNaira(w.price)} with a ${WARRANTY_MONTHS}-month warranty and insured delivery in Akwa Ibom, Port Harcourt and Abia State.`,
  };
}

export default async function WatchPage({ params }: Props) {
  const w = getWatch((await params).slug);
  if (!w) notFound();

  const specs: [string, string][] = [...w.details, ["Warranty", `${WARRANTY_MONTHS} months`]];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${w.brand} ${w.model}`,
    sku: w.slug,
    image: w.image,
    brand: { "@type": "Brand", name: w.brand },
    description: w.description,
    offers: { "@type": "Offer", priceCurrency: "NGN", price: w.price, availability: "https://schema.org/InStock" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-[0.68rem] tracking-[0.2em] text-smoke uppercase">
        <Link href="/shop" className="hover:text-gold">Collection</Link>
        <span className="mx-3">/</span>
        <Link href={`/shop?brand=${encodeURIComponent(w.brand)}`} className="hover:text-gold">{w.brand}</Link>
        <span className="mx-3">/</span>
        <span className="text-mist">{w.model}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <ProductGallery watch={w} />
        </div>

        <div>
          <p className="text-[0.7rem] tracking-[0.4em] text-gold uppercase">{w.brand}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-light sm:text-6xl">{w.model}</h1>
          <p className="mt-4 text-sm text-mist">{w.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {[w.category, `${WARRANTY_MONTHS}-month warranty`].map((t) => (
              <span key={t} className="border border-line px-3 py-1.5 text-[0.62rem] tracking-[0.2em] text-mist uppercase">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-baseline gap-3">
            <p className="font-serif text-4xl">{formatNaira(w.price)}</p>
            {w.oldPrice && (
              <>
                <p className="text-lg text-smoke line-through">{formatNaira(w.oldPrice)}</p>
                <span className="rounded bg-gold/10 px-2 py-0.5 text-sm font-semibold text-gold">-{discount(w)}%</span>
              </>
            )}
          </div>
          <p className="mt-2 text-xs text-smoke">Inclusive of VAT · Complimentary insured delivery</p>

          <div className="mt-8 flex items-stretch gap-3">
            <div className="flex-1">
              <AddToBagButton slug={w.slug} />
            </div>
            <div className="grid w-14 place-items-center border border-line">
              <WishlistButton slug={w.slug} />
            </div>
          </div>
          <Link
            href={`/concierge?type=question&watch=${w.slug}`}
            className="mt-3 block border border-line py-4 text-center text-[0.72rem] tracking-[0.3em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
          >
            Ask an Expert
          </Link>

          <ul className="mt-10 grid grid-cols-3 gap-4 border-y border-line py-6 text-center">
            {[
              { icon: <LoupeIcon className="h-6 w-6" />, label: "Authenticated" },
              { icon: <ShieldIcon className="h-6 w-6" />, label: `${WARRANTY_MONTHS}-Month Warranty` },
              { icon: <TruckIcon className="h-6 w-6" />, label: "Insured Delivery" },
            ].map((b) => (
              <li key={b.label} className="flex flex-col items-center gap-2 text-gold">
                {b.icon}
                <span className="text-[0.6rem] tracking-[0.2em] text-mist uppercase">{b.label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-10 leading-relaxed text-mist">{w.description}</p>

          <div className="mt-10">
            <Accordion title="Specifications" open>
              <dl className="divide-y divide-line/70">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3 text-sm">
                    <dt className="text-smoke">{k}</dt>
                    <dd className="text-right text-ivory">{v}</dd>
                  </div>
                ))}
              </dl>
            </Accordion>
            <Accordion title="Warranty">
              <p className="text-sm leading-relaxed text-mist">
                Every watch is covered by our {WARRANTY_MONTHS}-month warranty. For any warranty question, call or
                message us on {PHONE_DISPLAY} during our enquiry hours.
              </p>
            </Accordion>
            <Accordion title="Delivery & Returns">
              <p className="text-sm leading-relaxed text-mist">
                Hand-delivered and fully insured to addresses in Akwa Ibom, Port Harcourt (Rivers State) and Abia
                State, typically within 24–72 hours. We do not currently deliver outside these three areas.
                Returns accepted within 14 days in unworn condition with all seals intact.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      {relatedWatches(w).length > 0 && (
      <section className="mt-32">
        <Reveal className="flex items-end justify-between">
          <h2 className="font-serif text-4xl font-light">More Watches</h2>
          <Link href="/shop" className="hidden text-[0.7rem] tracking-[0.28em] text-mist uppercase hover:text-gold sm:block">
            View the Collection
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {relatedWatches(w).map((r, i) => (
            <Reveal key={r.slug} delay={i * 100}>
              <WatchCard watch={r} />
            </Reveal>
          ))}
        </div>
      </section>
      )}
    </div>
  );
}

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[0.72rem] tracking-[0.28em] uppercase">
        {title}
        <PlusIcon className="h-4 w-4 text-gold transition-transform duration-500 group-open:rotate-45" />
      </summary>
      <div className="mt-5">{children}</div>
    </details>
  );
}
