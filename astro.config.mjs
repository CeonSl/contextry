// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [preact()],

  vite: {
    plugins: [tailwindcss()],
    server: {
      port: 4321,
      host: true,
      watch: {
        usePolling: true,
      },
      hmr: {
        clientPort: 4321,
      },
    },
  },
});
