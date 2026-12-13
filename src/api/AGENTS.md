# Project Guidance

## Project

Green Nook is a Thai/English plant-shop demo built with React 19 and TanStack Start.
The app runs without Base44 services or a remote API.

## Structure

- The project root is the source root: `routes/`, `auth/`, `components.json/`, `data/`, and `lib/`.
- `vite.config.js` configures TanStack Start with `srcDirectory: "."`.
- `routes/` contains file-based routes; generated route files are owned by the router plugin.
- `components.json/` contains shared UI and site components. The Vite/jsconfig aliases map `@/components/*` there and `@/components/auth/*` to `auth/`.
- `lib/localStore.js` contains browser-local persistence. Do not add a remote service dependency unless explicitly requested.

## Local Preview Boundaries

- Profiles are local browser labels, not authenticated accounts; never store or request passwords.
- Cart, addresses, orders, contact messages, and newsletter signups stay in browser local storage.
- Checkout is simulated. It does not charge a payment method or deliver orders to a shop.
- Contact and newsletter submissions are not sent to anyone. Keep user-facing copy clear about this.
- Do not put sensitive user data or secrets in the browser.

## Commands

- `npm run dev` — local development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run preview` — serve the production build

Keep changes focused, preserve existing layout and localization patterns, and validate changes with the smallest relevant command.
