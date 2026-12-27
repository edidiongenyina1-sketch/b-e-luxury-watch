import Image from "next/image";
import Link from "next/link";
import WatchCard from "@/components/WatchCard";
import Reveal from "@/components/Reveal";
import { ArrowIcon, PhoneIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { brands, watches } from "@/lib/watches";
import { formatNaira } from "@/lib/format";
import { HOURS_SHORT, PHONE_DISPLAY, PHONE_TEL, WARRANTY_MONTHS } from "@/lib/site";

const marquee = [
  "Quality Wristwatches",
  `${WARRANTY_MONTHS}-Month Warranty`,
  "Insured Delivery",
  "Akwa Ibom · Port Harcourt · Abia",
];

export default function Home() {
  const spotlight = watches.find((w) => w.featured) ?? watches[0];
  const others = watches.filter((w) => w.slug !== spotlight?.slug).slice(0, 4);

  const promises: { icon: React.ReactNode; title: string; body: React.ReactNode }[] = [
    {
      icon: <ShieldIcon />,
      title: `${WARRANTY_MONTHS}-Month Warranty`,
      body: `Every watch is covered by our ${WARRANTY_MONTHS}-month warranty.`,
    },
    {
      icon: <TruckIcon />,
      title: "Insured Delivery",
      body: "Fully insured, hand-delivered across Akwa Ibom, Port Harcourt and Abia State, at no cost.",
    },
    {
      icon: <PhoneIcon />,
      title: "Talk to Us",
      body: (
        <>
          Call{" "}
          <a href={`tel:${PHONE_TEL}`} className="text-ivory underline-offset-4 hover:text-gold hover:underline">
            {PHONE_DISPLAY}
          </a>
          . {HOURS_SHORT}.
        </>
      ),
    },
  ];

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(30,79,194,0.16),transparent_55%),radial-gradient(ellipse_at_20%_100%,rgba(30,79,194,0.06),transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <p className="animate-fade-up text-[0.68rem] tracking-[0.45em] text-gold uppercase">
              Online · Akwa Ibom · Port Harcourt · Abia
            </p>
            <h1 className="animate-fade-up mt-6 font-serif text-[3.2rem] leading-[0.95] font-light [animation-delay:150ms] sm:text-7xl lg:text-[6.2rem]">
              Time, held
              <br />
              <em className="text-gold-gradient font-normal">in perfection.</em>
            </h1>
            <p className="animate-fade-up mx-auto mt-8 max-w-md text-base leading-relaxed text-mist [animation-delay:300ms] lg:mx-0">
              Quality wristwatches, delivered insured to your door in Akwa Ibom, Port Harcourt and Abia State.
            </p>
            <div className="animate-fade-up mt-10 flex flex-col items-center gap-4 [animation-delay:450ms] sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 bg-gold px-9 py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
              >
                Explore the Collection
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {spotlight && (
            <div className="order-1 flex flex-col items-center lg:order-2">
              <div className="relative">
                <div className="absolute inset-[18%] rounded-full bg-gold/20 blur-[90px]" />
                <Link
                  href={`/watch/${spotlight.slug}`}
                  className="relative block aspect-[3/4] h-[46svh] max-h-[560px] min-h-[320px] overflow-hidden border border-line bg-graphite"
                >
                  <Image
                    src={spotlight.image}
                    alt={spotlight.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 28rem, 70vw"
                    className="object-cover"
                  />
                </Link>
              </div>
              <Link
                href={`/watch/${spotlight.slug}`}
                className="mt-4 text-center text-xs tracking-[0.2em] text-smoke uppercase hover:text-gold"
              >
                {spotlight.brand} {spotlight.model}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ---------- HIGHLIGHTS STRIP ---------- */}
      <section aria-label="Why shop with us" className="overflow-hidden border-y border-line py-7">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap">
          {[...marquee, ...marquee, ...marquee].map((b, i) => (
            <span key={i} className="font-serif text-2xl tracking-wide text-mist/70 italic sm:text-3xl">
              {b}
              <span className="ml-16 text-gold not-italic">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED WATCH ---------- */}
      {spotlight && (
        <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-[12%] rounded-full bg-gold/20 blur-[90px]" />
              <Link
                href={`/watch/${spotlight.slug}`}
                className="relative block aspect-[3/4] overflow-hidden border border-line bg-graphite"
              >
                <Image
                  src={spotlight.image}
                  alt={spotlight.imageAlt}
                  fill
                  sizes="(min-width: 448px) 28rem, 100vw"
                  className="object-cover"
                />
              </Link>
            </Reveal>
            <Reveal delay={150} className="text-center lg:text-left">
              <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">New Arrival</p>
              <p className="mt-6 text-[0.7rem] tracking-[0.4em] text-mist uppercase">{spotlight.brand}</p>
              <h2 className="mt-3 font-serif text-5xl leading-tight font-light sm:text-6xl">{spotlight.model}</h2>
              <p className="mx-auto mt-8 max-w-lg leading-relaxed text-mist lg:mx-0">{spotlight.description}</p>
              <dl className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8 text-left lg:mx-0">
                {spotlight.highlights.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">{k}</dt>
                    <dd className="mt-2 font-serif text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
                <Link
                  href={`/watch/${spotlight.slug}`}
                  className="border border-gold px-9 py-4 text-[0.72rem] tracking-[0.3em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink"
                >
                  View Details
                </Link>
                <span className="font-serif text-2xl">{formatNaira(spotlight.price)}</span>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------- MORE WATCHES (shown once there is more than one watch) ---------- */}
      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
          <Reveal className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
            <div>
              <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">The Collection</p>
              <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">More Watches</h2>
            </div>
            <Link href="/shop" className="group inline-flex items-center gap-2 text-[0.7rem] tracking-[0.28em] text-mist uppercase hover:text-gold">
              View all {watches.length} watches <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((w, i) => (
              <Reveal key={w.slug} delay={i * 120}>
                <WatchCard watch={w} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ---------- PROMISE ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal className="text-center">
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">The Gold’s Promise</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-light sm:text-5xl">
            Certainty, in every second.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-line sm:grid-cols-3">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="bg-ink p-10">
              <div className="text-gold">{p.icon}</div>
              <h3 className="mt-6 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SHOP BY BRAND (shown once there is more than one brand) ---------- */}
      {brands.length > 1 && (
        <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
          <Reveal>
            <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Our Brands</p>
            <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Shop by Brand</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-5">
            {brands.map((b, i) => {
              const count = watches.filter((w) => w.brand === b).length;
              return (
                <Reveal key={b} delay={(i % 5) * 80} className="bg-ink">
                  <Link
                    href={`/shop?brand=${encodeURIComponent(b)}`}
                    className="group flex h-40 flex-col justify-between p-6 transition-colors duration-500 hover:bg-graphite"
                  >
                    <span className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">
                      {count} {count === 1 ? "watch" : "watches"}
                    </span>
                    <span className="flex items-end justify-between font-serif text-2xl leading-tight transition-colors group-hover:text-gold-soft">
                      {b}
                      <ArrowIcon className="h-4 w-4 shrink-0 -translate-x-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------- CONCIERGE ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal className="relative overflow-hidden border border-line bg-[radial-gradient(ellipse_at_top,rgba(30,79,194,0.10),transparent_65%)] px-6 py-20 text-center sm:px-16">
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Private Client Service</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight font-light sm:text-6xl">
            Searching for something <em className="text-gold-soft">rarer?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-mist">
            Our concierge sources allocation-only and discontinued references through a trusted network of
            collectors worldwide. Tell us what you’re looking for. We’ll handle the rest, discreetly.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/concierge?type=source"
              className="bg-gold px-9 py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
            >
              Source a Watch
            </Link>
            <Link
              href="/concierge?type=question"
              className="border border-line px-9 py-4 text-[0.72rem] tracking-[0.3em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
            >
              Ask an Expert
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
