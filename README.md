# Mela 2027

Static website for the Mela 2027 scout camp, built with
[Astro](https://astro.build) and hosted on AWS Amplify Hosting.

## Brand

Colours, type and motifs are taken from the camp's graphic identity
(`reference/Mela graafinen ilme.pdf`):

| Token | Hex | Role |
|---|---|---|
| `--mela-navy` | `#20395e` | Pääväri tumma (primary) |
| `--mela-cream` | `#f4efe5` | Pääväri vaalea (background) |
| `--mela-red` | `#c90031` | Kontrasväri 1 |
| `--mela-blue` | `#2a78c6` | Kontrasväri 2 & 4 |
| `--mela-brown` | `#3d1102` | Kontrasväri 3 |
| `--mela-peach` | `#f6ca91` | Accent |

- Headings: **Argentum Sans** (OFL-1.1) · Body: **Carlito** (OFL-1.1).
- Both fonts are self-hosted via `@fontsource/*` and imported in
  `src/layouts/Layout.astro`.
- Design tokens and components live in `src/styles/global.css`.
- Logo: `public/brand/mela-logo.svg` (navy, used over light backgrounds) and
  `public/brand/mela-logo-light.svg` (cream, used over the navy topbar). Both
  are the provided SVG with its baked-in cream box and net removed.
- Fishnet (`verkko`): `public/brand/verkko.webp` — built from the provided
  `reference/verkko.svg` texture (that SVG embeds a 2830×2830 photo-net). The
  texture isn't exactly periodic, so instead of a crop it's made seamless with
  an offset-and-cross-fade (roll by half + triangular mask), which tiles on both
  axes with no seams, re-coloured to a flat tone between the cream 500 and 600
  scale steps (`#ded9d0`). Used as a repeating `--net` background at
  `--net-size`.
- Text on red/CTA backgrounds is always the beige `--on-accent`.
- Hero background: `public/brand/hero.jpg` (from a camp photo in `reference/`),
  set via `--hero-image` and tinted with a 45% cream overlay so the dark text
  stays readable. A CSS film-grain layer (`.hero-grain`, tiled SVG noise via
  the `--grain` token) sits over the photo. Swap the token to change the photo.
- Secondary text uses `--muted` (a readable dark navy); light-on-dark text is
  only used on the navy topbar/footer and the beige on red.

## Features

- Static content authored in Markdown/`.astro` pages
- PDF documents served from `public/docs/`
- URL redirects to external services (e.g. the registration portal)

## Requirements

- Node.js 20+
- [pnpm](https://pnpm.io) 10 (pinned via the `packageManager` field)

## Local development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # outputs to dist/
pnpm preview  # serve the production build locally
```

## Project structure

```
public/                     # static assets served as-is
  brand/mela-logo.svg
  docs/mela-2027-leirikirje-1.pdf
  favicon.svg
src/
  layouts/Layout.astro
  pages/index.astro
  styles/global.css         # brand tokens + components
reference/                  # design sources (not published)
  Mela graafinen ilme.pdf
  Mela logo.svg
amplify.jsonc               # AWS Amplify (Gen 3) app + deploy config
```

## Adding content

- **New page:** add `src/pages/<name>.astro`. It becomes `/<name>/`.
- **PDF:** drop the file in `public/docs/` and link to `/docs/<file>.pdf`.
- **Redirect:** add an entry to `redirects` in `astro.config.mjs`:

  ```js
  redirects: {
    "/ilmoittaudu": "https://example.com/registration",
  }
  ```

  Astro generates a static redirect page that works locally and on any host.
  For a true HTTP `301`/`302` at the CDN edge, also add the same path to
  `routes` in `amplify.jsonc` (see below).

## Deploying to AWS Amplify

1. Push this repository to GitHub.
2. In the AWS Amplify console choose **Host a web app** → connect the repo and
   branch (`main`).
3. Amplify (Gen 3) reads `amplify.jsonc`. The `deploy` block runs
   `pnpm install --frozen-lockfile` and `pnpm run build`, then uploads
   `dist/` (the static site output).
4. Add the custom domain `mela2027.fi`: **App settings → Domain management**.
   Amplify provisions the TLS certificate; point DNS at the generated records
   (or use a Route53 hosted zone).

Edge redirects and rewrites live in the `routes` block of `amplify.jsonc`
(pattern → `{ "to", "status" }`). The Astro `redirects` config is a fallback
that also works locally; `routes` takes precedence and returns a real HTTP
`301`/`302`. Host rules do not apply to local `pnpm dev`/`preview`.
