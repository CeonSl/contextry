// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import tailwindcss from "@tailwindcss/vite";
import nodeAdapter from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  integrations: [preact()],
  adapter: nodeAdapter({ mode: "standalone" }),
  output: "server",

  i18n: {
    defaultLocale: "es",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: true,
      fallbackType: "redirect",
    },
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      port: 4321,
      host: true,
      watch: {
        ignored: ["**/node_modules/**", "**/.git/**", "**/dist/**"],
        usePolling: true,
      },
      hmr: {
        clientPort: 4321,
      },
    },
  },
});
