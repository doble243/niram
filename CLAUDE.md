# Perfumería Niram — Showcase

Single-page marketing site for **Perfumería Niram** (perfumery in Unión, Montevideo). Primary conversion: WhatsApp inquiries. No e-commerce backend.

## Stack

| Layer | Choice |
|-------|--------|
| Framework | TanStack Start (React 19, file-based routes) |
| Router | `@tanstack/react-router` — `src/routes/`, `routeTree.gen.ts` is generated |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), design tokens in `src/styles.css` |
| UI primitives | shadcn/ui (`components.json`, `src/components/ui/`) |
| Icons | `lucide-react` |
| Data fetching | React Query (wired in `src/router.tsx`, minimal usage today) |
| Deploy target | Cloudflare Workers via `@cloudflare/vite-plugin` + `wrangler.jsonc` |
| Package manager | npm (`package-lock.json`); `bunfig.toml` exists for optional Bun installs |

## Commands

```bash
npm install
npm run dev      # Vite dev server
npm run build    # Client + SSR worker → dist/
npm run preview
npm run lint
npm run format
```

Production entry: `src/server.ts` → TanStack Start server entry. Build output: `dist/client` (assets) + `dist/server` (worker).

## Project layout

```
src/
  routes/           # TanStack file routes (__root.tsx, index.tsx)
  components/
    niram/          # Page sections (Hero, Categories, Contact, …)
    ui/             # shadcn components — prefer reusing over one-offs
  lib/
    niram-data.ts   # Business copy, categories, featured products, contact URLs
    utils.ts        # cn() helper
    error-capture.ts, error-page.ts  # SSR error branding
  assets/           # Local JPGs imported by niram-data and sections
  styles.css        # Theme: cream, gold, nude, rose, ink; Cormorant + Inter
  server.ts         # Cloudflare worker fetch handler
  start.ts          # Request middleware (500 HTML fallback)
  router.tsx        # createRouter + QueryClient
```

## Conventions

- **Path alias**: `@/*` → `src/*` (see `tsconfig.json`, `vite.config.ts`).
- **Content edits**: Prefer `src/lib/niram-data.ts` for WhatsApp number, social links, address, categories, featured items, and pre-filled `waLink()` messages. Placeholder WhatsApp: `59899000000` — replace with real number.
- **New sections**: Add under `src/components/niram/`, compose in `src/routes/index.tsx`. Use existing tokens (`gold`, `cream`, `ink`, `font-display`, `animate-elegant-in`, etc.) from `styles.css`.
- **CTAs**: External WhatsApp links via `waLink(msg)` from `niram-data`; `target="_blank"` + `rel="noopener noreferrer"`.
- **SEO**: Route-level `head()` in `index.tsx`; defaults in `__root.tsx` (`lang` is `en` — consider `es` for Uruguay audience).
- **Language**: UI copy is Spanish (Uruguay). Keep tone warm, local, boutique (not generic e-commerce).
- **Scope**: Showcase only — no cart, auth, or API unless explicitly requested.

## Design system

- Premium perfumery palette: gold primary, cream/nude backgrounds, Cormorant Garamond display + Inter body (loaded in root `head`).
- shadcn style: `new-york`, CSS variables in `:root` / `@theme inline`.
- Mobile-first layouts; floating `WhatsappFloat` on all pages.

## SSR / errors

- `src/start.ts`: middleware catches non-HTTP errors → branded HTML 500.
- `src/server.ts`: normalizes h3 “swallowed” SSR JSON errors to same branded page.
- Do not remove `error-capture` import chain without understanding SSR failure paths.

## Cloudflare

- `wrangler.jsonc`: `main: src/server.ts`, `nodejs_compat`, name `tanstack-start-app`.
- Cloudflare plugin only active on `vite build` (`vite.config.ts`).

## What not to do

- Do not commit secrets or real phone numbers without user confirmation.
- Avoid adding heavy dependencies for static marketing content.
- Do not edit `routeTree.gen.ts` manually — regenerate via dev/build.
- Minimize diffs: change `niram-data` or one section component rather than refactoring unrelated UI.

## Common tasks

| Task | Where |
|------|--------|
| Update contact / social | `src/lib/niram-data.ts` |
| Change hero or section UI | `src/components/niram/*.tsx` |
| Add shadcn component | `npx shadcn@latest add <name>` (aliases in `components.json`) |
| New page/route | `src/routes/<name>.tsx` + rebuild route tree |
| Theme / globals | `src/styles.css` |
| Deploy name / worker config | `wrangler.jsonc` |
