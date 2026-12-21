// Buat service worker (Workbox) setelah prerender. vite-plugin-pwa tidak menulis sw.js
// saat build prerender, jadi dibuat di sini dengan konfigurasi yang sama dari vite.config.ts.
import { generateSW } from "workbox-build";

const { count, size, warnings } = await generateSW({
  globDirectory: "dist/client",
  globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
  globIgnores: ["sw.js", "workbox-*.js"],
  swDest: "dist/client/sw.js",
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  navigateFallback: "/",
  navigateFallbackDenylist: [/^\/api\//, /^\/sitemap\.xml/, /^\/~/],
  runtimeCaching: [
    {
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: { cacheName: "html", networkTimeoutSeconds: 3 },
    },
    {
      urlPattern: ({ request }) => ["style", "script", "worker"].includes(request.destination),
      handler: "StaleWhileRevalidate",
      options: { cacheName: "assets" },
    },
    {
      urlPattern: ({ request }) => ["image", "font"].includes(request.destination),
      handler: "CacheFirst",
      options: {
        cacheName: "media",
        expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
  ],
});
for (const w of warnings) console.warn("[postbuild] " + w);
console.log(`[postbuild] sw.js: ${count} file precache, ${(size / 1024).toFixed(0)} KiB`);
