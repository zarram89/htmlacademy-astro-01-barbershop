// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://scintillating-bonbon-0fa57e.netlify.app",
  trailingSlash: "never",
  build: {
    format: "directory",
  },
  prefetch: true,
  experimental: {
    clientPrerender: true,
  },
});
