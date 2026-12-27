# Gold’s Luxury — Fine Watch Boutique (Frontend Phase)

Next.js 15 · TypeScript · Tailwind CSS v4. Dark “private salon” design, NGN pricing.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/watches.ts` | Catalogue: add each watch here with its photo from `public/watches` (NGN prices) |
| `src/lib/site.ts` | Head office address, phone number, enquiry hours and warranty length |
| `src/components/StoreProvider.tsx` | Bag + wishlist state (saved in the browser) |
| `src/app/page.tsx` | Home |
| `src/app/shop` | Collection with filters, search, sort |
| `src/app/watch/[slug]` | Product page (gallery, specs, SEO schema) |
| `src/app/checkout` | Checkout UI (no payment yet) |
| `src/app/concierge` | Expert questions / sourcing / trade-in requests |
| `src/app/about` | The House, authenticity, warranty, delivery |
| `src/lib/format.ts` | Naira formatting and `deliveryAreas` (Akwa Ibom, Port Harcourt, Abia only) |

## Placeholders to replace before launch

- Check the head office address, phone number, enquiry hours and warranty length in `src/lib/site.ts`
- Confirm the Matturi price in `watches.ts` and add the rest of your watches with photos

## Next phases

1. Database (Prisma + PostgreSQL) for products, orders, client requests
2. Paystack checkout + order emails
3. Customer accounts
4. Admin dashboard (stock, orders, request inbox)
