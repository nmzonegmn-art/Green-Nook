# Green Nook

Green Nook is a Thai/English plant shop demo built with React and TanStack Start.
It runs without Base44 services or a remote API.

## Run locally

Run these commands from the workspace root:

```bash
npm ci --prefix src/api
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Local preview limitations

- The welcome page is public; shop pages require a local browser profile. This is a demo gate, not real account security.
- Products and catalog content are bundled with the app.
- Cart, local profile, saved addresses, orders, contact messages, and newsletter signups are stored in the browser's local storage on this device.
- The local profile does not verify identity and is not secure account authentication.
- The login page uses the spotlight-reveal branch artwork as a decorative background; the form still creates a local browser profile.
- Rounded, bordered card surfaces use a shared pointer-following green highlight; form controls and buttons are excluded.
- Checkout is a demo only. It does not charge a payment method or send orders to a store.
- Clearing this browser's site data removes locally saved information.

## Media credits

- The root landing page uses the scroll-driven film component with Green Nook copy in Thai and English. Its video, stills, and ambient audio load from the URLs in `components.json/ui/stone-house-scroll-hero.tsx`; the main calls to action lead to login.
