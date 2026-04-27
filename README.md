# IdleLink Website

Homepage for [idlelink.app](https://idlelink.app) — built with Astro 6 + Tailwind 4, deployed on Cloudflare Pages.

## Stack

- Astro 6 (static output)
- Tailwind CSS 4 via `@tailwindcss/vite`
- `@astrojs/sitemap`
- `@astrojs/cloudflare` adapter
- Lucide Astro (icons)
- i18n: `en` (default) + `ko` via Astro i18n routing

## Design System

Design tokens are defined in `src/styles/global.css` and match the desktop app (`frontend/src/index.css`).

- Apple Bright theme (default): `hsl(var(--primary))` = iOS system blue
- Midnight theme (dark): `hsl(var(--primary))` = purple accent

Toggle by adding/removing the `dark` class on `<html>`.

## Dev

```sh
pnpm install
pnpm dev           # localhost:4321
pnpm build         # production build to dist/
pnpm preview       # preview dist/ locally
```

## Deployment

Cloudflare Pages via GitHub Actions (`.github/workflows/deploy.yml`).

Required GitHub Secrets:
- `CLOUDFLARE_API_TOKEN` — Pages:Edit permission
- `CLOUDFLARE_ACCOUNT_ID` — found in CF dashboard

## Page Structure

```
src/pages/
  index.astro          — Landing (en)
  ko/index.astro       — Landing (ko)
  features.astro
  pricing.astro
  download.astro
  about.astro
  privacy.astro
  terms.astro
  docs/
    index.astro
    [...slug].astro
  blog/
    index.astro
    [...slug].astro
```

## Adding Content

- **Marekting copy (hero, features):** `src/lib/i18n.ts` — `translations.en` and `translations.ko`
- **New blog post:** add entry to `getStaticPaths()` in `src/pages/blog/[...slug].astro`
- **New docs page:** add slug in `src/pages/docs/[...slug].astro`
- **Email form backend:** replace `action="#"` in `HeroSection.astro` and `download.astro` with the AWS SES endpoint URL after operator setup
