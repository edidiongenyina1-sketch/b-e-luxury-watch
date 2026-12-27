import type { Metadata } from "next";
import { Suspense } from "react";
import ConciergeForm from "./ConciergeForm";
import { HEAD_OFFICE, HOURS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Help & Concierge",
  description: "Ask an expert, sell your watch or have us source a rare reference.",
};

export default function ConciergePage() {
  const rows: [string, React.ReactNode][] = [
    [
      "Head Office",
      <>
        {HEAD_OFFICE}
        <span className="mt-2 block font-sans text-sm text-smoke">For enquiries only, not a physical store</span>
      </>,
    ],
    [
      "Phone",
      <a key="tel" href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-gold">
        {PHONE_DISPLAY}
      </a>,
    ],
    [
      "Enquiry Hours",
      <>
        {HOURS.map(([day, time]) => (
          <span key={day} className="block">
            {day} · {time}
          </span>
        ))}
        <span className="mt-2 block font-sans text-sm text-smoke">Online enquiries follow the same hours</span>
      </>,
    ],
    ["Online Only", "Order online. Every watch ships insured to your door"],
  ];

  return (
    <div className="mx-auto grid max-w-7xl gap-16 px-4 pt-36 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Private Client Service</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] font-light sm:text-6xl">
          Expert help,
          <br />
          <em className="text-gold-soft">wherever you are.</em>
        </h1>
        <p className="mt-8 max-w-md leading-relaxed text-mist">
          Gold’s Luxury is an online-only store. Ask our watch experts anything before you buy,
          or let our concierge source allocation-only and discontinued references. Selling? Ship your
          watch to us, fully insured, for a fair valuation.
        </p>
        <dl className="mt-12 space-y-8 border-t border-line pt-10">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">{k}</dt>
              <dd className="mt-2 font-serif text-xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Suspense fallback={<div className="h-96" />}>
        <ConciergeForm />
      </Suspense>
    </div>
  );
}
