"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { brands } from "@/lib/watches";
import { HEAD_OFFICE, HOURS_SHORT, PHONE_DISPLAY, PHONE_TEL, WARRANTY_MONTHS } from "@/lib/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer className="mt-32 border-t border-line bg-onyx">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo className="!items-start" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              Quality wristwatches, sold online and delivered fully insured to your door in Akwa Ibom, Port
              Harcourt and Abia State.
            </p>
            <form
              className="mt-8 flex max-w-sm items-end gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setJoined(true);
              }}
            >
              {joined ? (
                <p className="text-sm text-gold">Thank you. New arrivals will reach you first.</p>
              ) : (
                <>
                  <label className="flex-1">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email for private arrivals"
                      className="lux-input text-sm"
                    />
                  </label>
                  <button className="pb-3 text-[0.7rem] tracking-[0.25em] text-gold uppercase hover:text-gold-soft">Join</button>
                </>
              )}
            </form>
          </div>

          <FooterCol title="Brands">
            {brands.slice(0, 6).map((b) => (
              <Link key={b} href={`/shop?brand=${encodeURIComponent(b)}`}>
                {b}
              </Link>
            ))}
          </FooterCol>
          <FooterCol title="The House">
            <Link href="/about">Our Story</Link>
            <Link href="/about#authenticity">Authenticity Guarantee</Link>
            <Link href="/concierge?type=question">Ask an Expert</Link>
            <Link href="/concierge?type=sell">Sell or Trade-in</Link>
          </FooterCol>
          <FooterCol title="Client Care">
            <Link href="/about#delivery">Insured Delivery</Link>
            <Link href="/about#warranty">{WARRANTY_MONTHS}-Month Warranty</Link>
            <Link href="/wishlist">Wishlist</Link>
            <span>Online only · Delivery in Akwa Ibom, Port Harcourt &amp; Abia</span>
            <span className="leading-relaxed">
              <span className="block text-[0.62rem] tracking-[0.25em] text-smoke uppercase">Head Office</span>
              {HEAD_OFFICE}
            </span>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <span className="text-xs leading-relaxed text-smoke">Enquiries: {HOURS_SHORT}</span>
          </FooterCol>
        </div>

        <div className="gold-rule mt-16" />
        <div className="mt-8 flex flex-col gap-4 text-[0.7rem] leading-relaxed text-smoke md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Gold’s Luxury. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            Gold’s Luxury is an independent retailer and is not affiliated with, sponsored or endorsed by any of the
            brands it offers. All brand names and trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[0.68rem] tracking-[0.3em] text-gold uppercase">{title}</h3>
      <div className="mt-6 flex flex-col gap-3 text-sm text-mist [&_a:hover]:text-ivory [&_a]:transition-colors">{children}</div>
    </div>
  );
}
