import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mela2027.fi",
  build: {
    format: "directory",
  },
  // Redirects work locally and on any host (Amplify, Netlify, etc.).
  // /ilmoittaudu is now a countdown page until registration opens 1.1.2027.
  redirects: {
    "/leirikirje1": "/docs/mela-2027-leirikirje-1.pdf",
  },
});
