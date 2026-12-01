# yhangry prototypes

Clickable UI prototypes for live user testing. Each prototype gets its own link. No backend, no database.

Built with the same stack as the booking app (React 18, Tailwind 3, Phosphor icons, DM Sans, same brand colours and breakpoints), so what gets tested can be lifted straight into `apps/booking-app`.

## Add a new prototype

```bash
pnpm install
pnpm new booking-flow-v2
pnpm dev
```

- Open http://localhost:5173/booking-flow-v2/
- Build the screens in `prototypes/booking-flow-v2/App.jsx`
- Push to GitHub. Vercel deploys it to `https://<vercel-domain>/booking-flow-v2/`

## How it works

- `prototypes/<name>/` is one prototype = one link. Name must be lowercase with dashes.
- Folders starting with `_` (like `_template`) are not deployed.
- `shared/` holds things every prototype can use: `Logo`, base styles, `mount`. Import with `@shared/...`.
- `tailwind.config.js` is copied from `apps/booking-app/tailwind.config.js`. If the booking app's theme changes, copy it over again.
- Use the booking app's Tailwind classes (`bg-brand-primary`, `text-new-copy`, `shadow-xs`, etc.) so screens match production.
- Fake data lives in the prototype itself (a JS array at the top of the file is fine).

## Branch previews

Every branch pushed gets its own Vercel preview link. Use a branch to test a variant without touching the live link.

## Heads up

- Links are public to anyone who has them. Pages are marked `noindex` so Google won't list them, but don't put real customer or chef data in here.
