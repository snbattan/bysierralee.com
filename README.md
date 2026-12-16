# bysierralee.com

Sierra Lee's portfolio — lifting heavy & living intentionally, at website
scale. The launch prototype has four pages: Home (/), Links (/links), My Story (/my-story), and Dev Work (/dev-work).

## Design contract

**`design.md`** (repo root) is the design contract for this project —
colors, type, spacing, motion, components, voice, and quality bars all
come from it. If it's not in design.md, it's off-brand. The canonical
copy lives with the portfolio goal docs; this repo copy travels with the
code.

## Stack

- **Astro 5+** (static output) with **Tailwind CSS v4** (via the
  `@tailwindcss/vite` plugin; tokens defined once in
  `src/styles/global.css` and mirrored into the Tailwind theme)
- **npm** is the only package manager (Webflow Cloud constraint)
- **Node ≥ 22** (see `engines` in `package.json`)
- League Spartan self-hosted via `@fontsource/league-spartan`;
  TAN Nimbus webfont in hand; Permanent Marker via fontsource (see `public/fonts/README.txt`)

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run check:mvp # build and check the launch routes, navigation, and sitemap
```

## Webflow Cloud constraints (do not break these)

Hosting is **Webflow Cloud**, which deploys this Astro app from GitHub at
the root of bysierralee.com; at Source GA (Feb 1, 2027) the same repo is
brought into Source as an environment upgrade.

- Astro **5+**, Node **22+**, **npm only**
- **Never set `base` or `build.assetsPrefix`** in `astro.config.mjs` —
  Webflow Cloud injects the mount path at build time and overwrites them
- `webflow.json` at the repo root pins `"framework": "astro"`
- Edge runtime: keep the site static-first; no Node-only server APIs

## Structure

```
src/
  styles/global.css     all design.md tokens (CSS vars + Tailwind theme)
  layouts/BaseLayout.astro
  components/Sphere.astro   the signature moment (static placeholder for now)
  pages/                Home, Links, My Story, Dev Work, 404, and sitemap
  prototypes/           Deferred Closet and draft legal pages (not routable)
  content/              closet collections: pieces/ and fits/
  content.config.ts     collection schemas (Astro 5)
public/
  fonts/                TAN Nimbus webfont + fontsource packages
  images/               photos, OG image, leopard tile
design.md               the design contract
webflow.json            Webflow Cloud manifest
```

## Status

The first release intentionally uses the same cobalt Astro template for all four routes, with League Spartan titles. Earlier page drafts are preserved under `src/prototypes/`. Confirm the TAN Nimbus webfont license before publishing publicly. The
Closet and legal drafts remain in source, outside the generated routes.
The primary navigation and sitemap use the same four-page allowlist.
