// Store catalogue. To add a watch: put its photo in /public/watches and add an entry to `watches` below.
// Prices are in NGN.

export const categories = [
  "Men’s Watches",
  "Women’s Watches",
  "Couple & Gift Sets",
  "Smart Watches",
  "Kids’ Watches",
  "Accessories",
] as const;
export type Category = (typeof categories)[number];

export interface Watch {
  slug: string;
  brand: string;
  model: string;
  category: Category;
  subtitle: string; // short line under the name, e.g. "Chronograph · Black silicone strap"
  price: number; // NGN
  oldPrice?: number; // NGN, shown struck through when on offer
  image: string; // main photo, e.g. "/watches/my-watch.jpg"
  imageAlt: string;
  gallery?: string[]; // extra photos
  featured?: boolean; // the first featured watch is spotlighted on the homepage
  description: string;
  highlights: [string, string][]; // three short facts shown on the homepage spotlight
  details: [string, string][]; // rows of the specifications list on the product page
}

export const watches: Watch[] = [
  {
    slug: "matturi-sport-chronograph",
    brand: "Matturi",
    model: "Sport Chronograph",
    category: "Men’s Watches",
    subtitle: "Chronograph · Black silicone strap",
    price: 22_000,
    image: "/watches/matturi-sport-chronograph.jpg",
    imageAlt: "Matturi Sport Chronograph watch with a brushed gold and black case and a black silicone strap",
    featured: true,
    description:
      "A bold black-and-gold sport chronograph. Brushed gold-tone case with black mesh accents, three sub-dials, a date window and a black silicone strap. Brand new, with its box and tag.",
    highlights: [
      ["Case", "Gold & black"],
      ["Strap", "Black silicone"],
      ["Features", "Chronograph, date"],
    ],
    details: [
      ["Brand", "Matturi"],
      ["Model", "Sport Chronograph"],
      ["Case", "Gold-tone and black"],
      ["Dial", "Black with gold accents"],
      ["Features", "Chronograph, date window"],
      ["Strap", "Black silicone"],
      ["Condition", "Brand new, with box and tag"],
    ],
  },
];

export const brands = Array.from(new Set(watches.map((w) => w.brand)));

export const discount = (w: Watch) =>
  w.oldPrice ? Math.round(((w.oldPrice - w.price) / w.oldPrice) * 100) : 0;

export function getWatch(slug: string) {
  return watches.find((w) => w.slug === slug);
}

export function relatedWatches(watch: Watch, count = 4) {
  return watches
    .filter((w) => w.slug !== watch.slug)
    .sort((a, b) => {
      const score = (w: Watch) =>
        (w.brand === watch.brand ? -2 : 0) + Math.abs(Math.log(w.price / watch.price));
      return score(a) - score(b);
    })
    .slice(0, count);
}
