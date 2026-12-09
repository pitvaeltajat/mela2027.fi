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
amplify.jsonc      # AWS Amplify (Gen 3) app + deploy config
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
