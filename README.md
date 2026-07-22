# Glamify Beauty

A Next.js 14 (App Router) + Tailwind CSS e-commerce front end recreating the Glamify beauty store design: Home, Shop (all products with filters), Cart, and Checkout (shipping/payment/review stepper).

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Pages

- `/` — Home: hero banner, feature strip, shop-by-category
- `/shop` — All Products: sidebar with expandable category dropdowns (each showing its sub-types), price range, brand filters, sort, product grid
- `/product/[id]` — Product detail: full description, quantity selector, add to cart, and "You May Also Like" similar products from the same category
- `/cart` — Your Cart: line items with quantity controls, order summary
- `/checkout` — Checkout: 3-step flow (Shipping → Payment → Review). Payment supports **M-Pesa** (enter phone number, simulated STK push) or **WhatsApp** (opens a pre-filled order message to your store's WhatsApp number)

## Notes

- Cart state is shared across pages via React Context (`components/CartContext.tsx`) — items added on the Shop or product-detail page appear in Cart and Checkout. State resets on page reload (no backend/persistence wired up).
- **M-Pesa**: the STK push in `app/checkout/page.tsx` is simulated (a timed UI state) — wire it up to Safaricom's Daraja API on your backend to actually charge customers.
- **WhatsApp**: update `STORE_WHATSAPP_NUMBER` in `app/checkout/page.tsx` to your real store number (international format, no `+` or leading zeros, e.g. `254712345678`).
- Categories and their sub-types (e.g. Skincare → Serums, Moisturizers, Cleansers...) are defined in `categoryTree` in `lib/products.ts` — add products with a matching `subcategory` value to slot them into a filter.
- Product images are placeholder photos from Unsplash; swap the `image` field in `lib/products.ts` for your own product photography.
- Colors, fonts, and spacing live in `tailwind.config.ts` / `app/globals.css` if you want to adjust the palette (currently a rose/pink theme) or typography (Playfair Display + Poppins + Petit Formal Script for the "beauty" script accent).
