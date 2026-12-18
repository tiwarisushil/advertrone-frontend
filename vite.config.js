import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  plugins: [
    tailwindcss(),
    VitePWA({
      manifest: false,
      injectRegister: null,
      workbox: {
        navigateFallbackDenylist: [/^\/api/],
        skipWaiting: true,
        clientsClaim: true,
        maximumFileSizeToCacheInBytes: 5000000,
        globPatterns: ["**/*.{js,css,html,png,jpeg,svg,json,webmanifest}"],
      },
    }),
  ],
});
