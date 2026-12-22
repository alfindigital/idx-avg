// Buat service worker (Workbox) setelah prerender. vite-plugin-pwa tidak menulis sw.js
// saat build prerender, jadi seluruh pengaturannya ada di sini.
import { generateSW } from "workbox-build";

const { count, size, warnings } = await generateSW({
  globDirectory: "dist/client",
  globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
  globIgnores: ["sw.js", "404.html", "workbox-*.js"],
  swDest: "dist/client/sw.js",
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  // Semua halaman sudah jadi berkas statis, jadi tidak perlu navigateFallback. Kueri (?dd=, ?ref=) dibaca di
  // browser, maka halaman precache tetap cocok. Alamat ngawur diteruskan ke jaringan supaya dapat 404 asli.
  ignoreURLParametersMatching: [/.*/],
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
