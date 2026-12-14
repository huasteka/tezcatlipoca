import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    vue(),
  ],
  test: {
    environment: 'jsdom',
    server: {
      deps: {
        // element-plus is processed by Vite so its ESM and CSS imports resolve under Vitest
        inline: ['element-plus'],
      },
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
