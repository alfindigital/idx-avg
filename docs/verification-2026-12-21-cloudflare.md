# Pindah Lovable -> Cloudflare Pages + prerender (21 Des 2026)

Keputusan owner 21 Des 2026: kalkulator ri/avg/ddcal pindah dari Lovable ke Cloudflare agar terbaca bot. Jalur: tetap TanStack Start, `prerender` statis (`nitro: false`), output `dist/client` -> Pages project `avg-lotmetrik`. Commit `7a118ee`/`bcde967` (subagent), `6b2f8b5` (CI a11y menyajikan dist/client statis), `fac4681` (perf ikon/font). CI hijau.

- HTML mentah: `/` 43 -> 218 kata (teks "Tentang" + FAQ yang sebelumnya hanya ada di JSON-LD), `/buat` 43 -> 218, `/kalkulator-ara-arb` 289.
- Hasil hitung live Lovable vs build baru: 3 skenario identik; 32 muat 0 error konsol; axe a11y 0 pelanggaran.
- Perf: `icon-512.png` (816 px, 586 KB) dipakai sebagai logo 40 px dan favicon -> `logo-80.webp` 1 KB, favicon 32 px 1 KB, apple-touch-icon 180 px, icon-512 512 px 200 KB; preload font Google ganda dihapus.
- DNS `avg.lotmetrik.my.id`: A 185.158.133.1 (Lovable) -> CNAME `avg-lotmetrik.pages.dev` proxied; custom domain Pages `active`. Balik: kembalikan record A lama.
- Observatory (Singapura): sebelum perf ikon HP 86 / desktop 95; sesudah HP 87 (FCP 2,8 dtk, LCP 3,2 dtk, CLS 0) / desktop 99. Sisa: CSS + Google Fonts lintas-origin menahan FCP HP; kandidat: self-host font (seperti ddcal @fontsource).
- Deploy: `bun run build` lalu `bunx wrangler pages deploy dist/client --project-name avg-lotmetrik --branch main` (akun Cloudflare utama). Tombol Publish Lovable tidak lagi memengaruhi domain ini.
