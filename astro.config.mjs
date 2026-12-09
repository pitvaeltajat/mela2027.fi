import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mela2027.fi",
  build: {
    format: "directory",
  },
  // Redirects work locally and on any host (Amplify, Netlify, etc.).
  // Change the target to the real registration portal before launch.
  redirects: {
    "/ilmoittaudu": "https://example.com/registration",
  },
});
