import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { watches } from "@/lib/watches";
import { HEAD_OFFICE, HOURS_SHORT, PHONE_DISPLAY, PHONE_TEL, WARRANTY_MONTHS } from "@/lib/site";

export const metadata: Metadata = {
  title: "The House",
  description: "Gold’s Luxury: how we source, authenticate and deliver the world’s finest watches in Nigeria.",
};

const steps = [
  ["Sourcing", "We acquire only from authorised dealers, verified private collectors and established auction houses, with full provenance recorded."],
  ["Inspection", "Serial and reference numbers are verified, and the case, dial, hands and bracelet are examined under magnification."],
  ["Movement", "The caseback is opened by our watchmaker. The calibre is verified, and rate, amplitude and beat error are measured on a timegrapher."],
  ["Certification", "Each watch is pressure-tested, cleaned and issued with a Gold’s Luxury certificate and our 6-month warranty."],
];

export default function AboutPage() {
  const showcase = watches[0];
  return (
    <div className="overflow-x-clip pt-36">
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">The House</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] font-light sm:text-7xl">
          Precision is <em className="text-gold-gradient">a promise.</em>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-mist">
          Gold’s Luxury was founded on a simple belief: buying a fine watch in Nigeria should feel as certain, as
          discreet and as pleasurable as buying one in Geneva. Every piece we offer is one we would wear ourselves.
        </p>
      </section>

      <section id="authenticity" className="mx-auto mt-32 grid max-w-7xl scroll-mt-32 items-center gap-16 px-4 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative flex justify-center">
          <div className="absolute inset-[25%] rounded-full bg-gold/15 blur-[80px]" />
          {showcase && (
            <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden border border-line bg-graphite">
              <Image src={showcase.image} alt={showcase.imageAlt} fill sizes="24rem" className="object-cover" />
            </div>
          )}
        </Reveal>
        <div>
          <Reveal>
            <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Authenticity Guarantee</p>
            <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Four steps. No exceptions.</h2>
          </Reveal>
          <ol className="mt-12 space-y-10">
            {steps.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 100} className="flex gap-6">
                <span className="font-serif text-3xl text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-32 grid max-w-7xl gap-px bg-line px-0 sm:grid-cols-2">
        <Reveal className="scroll-mt-32 bg-ink p-10 sm:p-14">
          <div id="warranty" className="scroll-mt-40" />
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Warranty</p>
          <h3 className="mt-4 font-serif text-3xl">{WARRANTY_MONTHS} months, on every watch</h3>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Every watch is covered by our {WARRANTY_MONTHS}-month warranty. For any warranty question, call or
            message us on {PHONE_DISPLAY} during our enquiry hours.
          </p>
        </Reveal>
        <Reveal delay={100} className="bg-ink p-10 sm:p-14">
          <div id="delivery" className="scroll-mt-40" />
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Delivery</p>
          <h3 className="mt-4 font-serif text-3xl">Insured, hand-delivered</h3>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Every order travels fully insured with a vetted courier, discreetly packaged and handed over only against
            identification, across Akwa Ibom, Port Harcourt (Rivers State) and Abia State, at no cost to you.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto mt-32 max-w-3xl px-4 text-center sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl font-light sm:text-5xl">Questions before you buy?</h2>
          <p className="mx-auto mt-5 max-w-lg text-mist">
            Talk to our watch experts about any piece before you buy.
          </p>
          <Link
            href="/concierge"
            className="mt-10 inline-block bg-gold px-10 py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
          >
            Contact Our Experts
          </Link>
          <p className="mt-10 text-[0.62rem] tracking-[0.3em] text-smoke uppercase">Head Office</p>
          <p className="mt-2 font-serif text-xl">{HEAD_OFFICE}</p>
          <p className="mt-4 text-sm text-mist">
            <a href={`tel:${PHONE_TEL}`} className="text-ivory underline-offset-4 hover:text-gold hover:underline">
              {PHONE_DISPLAY}
            </a>{" "}
            · Enquiries: {HOURS_SHORT}
          </p>
        </Reveal>
      </section>
    </div>
  );
}
