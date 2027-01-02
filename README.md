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

## Homepage editor

The private editor is available at `/admin`. It lets the store owner edit homepage copy and links, hide or show homepage sections, and move sections up or down. The section data is stored separately from the page rendering so it can later be mapped into a Nile theme settings schema.

For local development, copy `.env.example` to `.env.local`, set `HOME_EDITOR_PASSWORD` and `HOME_EDITOR_SESSION_SECRET`, and run `npm run dev`. Generate a session secret with `openssl rand -base64 32`. Local editor changes are written to `data/homepage-content.local.json`, which is ignored by Git.

For saved changes on Vercel, create a Supabase project and run [`supabase/homepage-content.sql`](supabase/homepage-content.sql) in its SQL editor. In Vercel project settings, add `HOME_EDITOR_PASSWORD`, `HOME_EDITOR_SESSION_SECRET`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` for Production, then redeploy. Use a unique password and keep the Supabase service-role key private. The homepage editor is protected by a seven-day HTTP-only session cookie. Until Supabase is configured, production renders the defaults and blocks edits from being saved.

The hero image field accepts an image path from the site's `public` folder, such as `/images/steez-fabric-hero.jpeg`. Add approved image files to `public/images` before selecting them.

## Merchant updates

- Manage products, variants, inventory and prices through Nile; the storefront reads those records.
- Update brand tokens and contact configuration in `src/config/storefront.ts` and `src/app/globals.css`.
- Set the public website URL in `NEXT_PUBLIC_SITE_URL` for canonical metadata and links.

## Current integration boundary

Catalogue and product detail reads are wired to the documented endpoint names. The server-backed anonymous cart add, read, quantity and remove paths use Nile's documented payloads when a publishable key is configured. The bag and wishlist also keep a local view for the keyless preview. Checkout, payment verification, OTP authentication, order history and reviews remain unfinished. The wholesale enquiry is WhatsApp-based. Product filters, complete pagination, product-specific sizing/reviews, store paused-state handling and verified shipping policy still need implementation before production launch. The homepage editor currently stores its settings in this project's private Supabase table. Connecting it to Nile's native theme editor will require Nile's theme settings API or schema support.
