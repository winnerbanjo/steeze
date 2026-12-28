# STEEZ AESTHETIQUE storefront

A mobile-first Next.js storefront foundation for STEEZ AESTHETIQUE. The repository started empty, so this project establishes the app structure, editorial design system, key shopping routes and a typed Nile client.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the Nile publishable API key.
4. Run `npm run dev` and open http://localhost:3000.

Without a publishable key the storefront displays an explicit development preview and does not manufacture products, prices or successful orders.

## Nile connection

The API client reads `NEXT_PUBLIC_NILE_API_URL` and sends `x-api-key` on requests. The current client covers store, status, catalogue, product and category reads described in the supplied brief. Keep the key publishable and configure allowed origins in Nile. Never put private merchant credentials in this project.

Before activating checkout, customer authentication, payments, reviews or transfer proof, verify their exact payload and response schemas against the merchant's current Nile docs and sandbox. The Nile docs were reviewed, including cart and checkout examples. The checkout UI remains gated because there is no merchant key and Nile's current storefront API does not expose a shipping-rate quote endpoint; shipping fees and zones cannot be safely inferred. No order or payment is simulated.

## Merchant updates

- Manage products, variants, inventory and prices through Nile; the storefront reads those records.
- Replace the campaign image URLs in `src/app/page.tsx` and `src/app/wholesale/page.tsx` with approved merchant campaign photography.
- Update brand tokens and contact configuration in `src/config/storefront.ts` and `src/app/globals.css`.
- Set the public website URL in `NEXT_PUBLIC_SITE_URL` for canonical metadata and links.

## Current integration boundary

Catalogue and product detail reads are wired to the documented endpoint names. The server-backed anonymous cart add, read, quantity and remove paths use Nile's documented payloads when a publishable key is configured. The bag and wishlist also keep a local view for the keyless preview. Checkout, payment verification, OTP authentication, order history and reviews remain unfinished. The wholesale enquiry is WhatsApp-based. Product filters, complete pagination, product-specific sizing/reviews, store paused-state handling and verified shipping policy still need implementation before production launch.
