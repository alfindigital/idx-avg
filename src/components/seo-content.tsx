import { FAQ } from "@/lib/faq";

// Teks penjelasan statis di bawah kalkulator. Ikut ter-prerender ke HTML mentah
// sehingga bisa dibaca bot pencari dan mesin jawaban (SEO/AEO).
export function SeoContent() {
  return (
    <section
      aria-labelledby="tentang-idxavg"
      className="mx-auto w-full max-w-[480px] px-4 pb-10 text-sm text-muted-foreground"
    >
      <h2 id="tentang-idxavg" className="mb-2 text-base font-semibold text-foreground">
        Tentang IDXAvg
      </h2>
      <p className="mb-4">
        IDXAvg adalah alat hitung gratis untuk menghitung harga rata-rata dan jumlah lot saham di
        Bursa Efek Indonesia. Masukkan rata-rata dan lot saat ini, lalu harga serta lot tambahan,
        dan hasilnya langsung tampil. Alat ini hanya berhitung dan bukan rekomendasi.
      </p>
      <h2 className="mb-2 text-base font-semibold text-foreground">Pertanyaan umum</h2>
      <dl className="space-y-3">
        {FAQ.map((f) => (
          <div key={f.q}>
            <dt className="font-medium text-foreground">{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
