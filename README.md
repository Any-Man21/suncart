# SunCart

A front-end demonstration of a complete summer store. There is no server or database: the bag, wishlist, orders, account and reviews are kept in the visitor's own browser.

## Run it

```bash
npm install
npm run dev     # development
npm run build && npm start   # production
npm test        # pricing, catalogue and card checks
npm run lint
```

No environment variables are needed.

## What's inside

- **181 products** in 8 categories, each with its own photograph (`src/data/catalogue.json`)
- **3D:** a Three.js ocean with a day and night cycle, a sunglasses studio, and a CSS 3D product ring
- **Moves everywhere:** without a graphics card the sea is a small low-resolution shader (`src/lib/water.js`) with light floating layers on top. With one, the full Three.js scene takes over. Reduced-motion settings are respected
- **Shopping:** filters kept in the URL, search (Ctrl+K), quick view, compare, wishlist, save for later, promo codes, gift wrap, four currencies
- **Checkout:** address, delivery, payment and review, then live tracking, receipts, cancelling and reordering
- **Account:** order history, addresses, points and stock reminders
- **Content:** shoppable lookbook, journal, deals, size guide, help pages and a helper chat

## Trying it out

Codes: `SUNNY10`, `SPLASH20`, `FREESHIP`. Test card: `4242 4242 4242 4242` with any future date. Any email works for sign-in. Passwords and full card numbers are never stored.

## Where things live

| Folder | Holds |
| --- | --- |
| `src/data` | Catalogue, articles, looks, help text |
| `src/lib` | Pricing, stores saved to localStorage, theme, validation |
| `src/components/three` | 3D scenes |
| `src/components/shop`, `home`, `pages`, `layout`, `ui` | Interface |

Photos are from Unsplash and are resized by its CDN.
