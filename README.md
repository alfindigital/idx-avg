# IDXAvg: Kalkulator Rata-rata Saham IDX

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Kalkulator gratis untuk investor saham Indonesia yang ingin tahu harga rata-rata baru dan jumlah lot tambahan sebelum membeli lagi (averaging). Tampilan mobile-first, tanpa daftar akun.

**Coba langsung: https://avg.lotmetrik.my.id**

## Yang bisa dilakukan

- Hitung harga rata-rata baru setelah menambah lot, termasuk harga break-even.
- Hitung berapa lot tambahan yang dibutuhkan untuk mencapai target rata-rata.
- Harga otomatis mengikuti tick size (fraksi harga) IDX.
- Opsi biaya beli dan jual.
- Riwayat hitungan yang bisa diekspor dan diimpor, serta pintasan keyboard.
- Halaman terpisah Kalkulator ARA ARB (`/kalkulator-ara-arb`).
- Bahasa Indonesia dan Inggris, bisa dipasang sebagai PWA.

## Cara menjalankan di komputer sendiri

Butuh [Bun](https://bun.sh) (ada file `bun.lock`).

```bash
git clone https://github.com/alfindigital/idx-avg.git
cd idx-avg
bun install
bun run dev      # server pengembangan, alamat tampil di terminal
bun run build    # build produksi
bun run test     # tes unit (vitest)
bun run lint     # ESLint
```

Dibangun dengan TanStack Start, React, Tailwind CSS, shadcn/ui, dan Vite. Rumus ada di `src/lib/calc.ts`.

## Catatan privasi

Riwayat hitungan disimpan di penyimpanan lokal browser kamu. Situs live memakai Microsoft Clarity untuk statistik pengunjung, dan hosting Lovable menambahkan skrip statistiknya sendiri.

## Catatan

Alat bantu hitung, bukan saran investasi.

## Kontribusi dan lisensi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md). Lisensi [MIT](LICENSE).
