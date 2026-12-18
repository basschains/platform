# Bass Chains

The Bass Chains storefront uses TanStack Start, React, TypeScript, and Tailwind CSS. Shopify supplies the live catalog, cart, and checkout.

## Run locally

1. Install Node.js 24 and Bun.
2. Run `bun install --frozen-lockfile`.
3. Copy `.env.example` to `.env` and fill in the project values. Use a public Shopify Storefront API token for `VITE_SHOPIFY_STOREFRONT_TOKEN`. Never use an Admin API token or a private key in a browser variable.
4. Run `npm run dev -- --host 127.0.0.1 --port 5173` and open [the storefront](http://127.0.0.1:5173/).

Run `npm test` for the test suite and `npm run build` for a production build. Configure the same environment variables before building on a host. Vite embeds public variables at build time.
