# Mela 2027

Static website for the Mela 2027 scout camp, built with
[Astro](https://astro.build) and hosted on AWS Amplify Hosting.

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
public/            # static assets served as-is
  docs/            # PDF documents (e.g. leiriohjeet.pdf)
  favicon.svg
src/
  layouts/Layout.astro
  pages/index.astro
amplify.yml        # AWS Amplify build spec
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
  For a true HTTP 301/302 (better for SEO), configure the rule at the host
  instead — see below.

## Deploying to AWS Amplify

1. Push this repository to GitHub.
2. In the AWS Amplify console choose **Host a web app** → connect the repo and
   branch (`main`).
3. Amplify auto-detects `amplify.yml`. The build installs pnpm, runs
   `pnpm install --frozen-lockfile && pnpm run build`, and publishes `dist/`.
4. Add the custom domain `mela2027.fi`: **App settings → Domain management**.
   Amplify provisions the TLS certificate; point DNS at the generated records
   (or use a Route53 hosted zone).

Redirects defined in `astro.config.mjs` are part of the build output. If you
want edge-level HTTP `301`/`302` redirects instead, configure them in the
Amplify console under **App settings → Rewrites and redirects** (classic
Amplify Hosting), or in `routes` in `amplify.jsonc` if the app uses the new
AWS Amplify. Those host rules do not apply to local `pnpm dev`/`preview`.
