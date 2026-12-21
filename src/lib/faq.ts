// Sumber tunggal FAQ: dipakai untuk JSON-LD (FAQPage) dan teks yang terlihat di halaman,
// supaya isi yang dibaca bot sama dengan yang dilihat pengguna.
export const FAQ = [
  {
    q: "Apa itu rata-rata saham?",
    a: "Rata-rata saham adalah strategi membeli tambahan lot saham di harga berbeda untuk menurunkan (rata-rata turun) atau menaikkan (rata-rata naik) harga rata-rata pembelian. IDXAvg membantu menghitung rata-rata baru dan lot yang dibutuhkan sebelum eksekusi.",
  },
  {
    q: "Bagaimana cara menghitung rata-rata turun saham?",
    a: "Rumus: rata-rata baru = (rata-rata lama × lot lama × 100 + harga beli × lot tambah × 100) ÷ ((lot lama + lot tambah) × 100). IDXAvg melakukan ini otomatis dengan validasi tick-size IDX.",
  },
  {
    q: "Apakah IDXAvg gratis?",
    a: "Ya, IDXAvg 100% gratis, tanpa registrasi, dan bisa dipasang sebagai aplikasi (PWA) di HP maupun desktop.",
  },
  {
    q: "Apa itu tick-size atau fraksi harga IDX?",
    a: "Fraksi harga IDX adalah kelipatan minimum perubahan harga: di bawah 200 (Rp1), 200–<500 (Rp2), 500–<2000 (Rp5), 2000–<5000 (Rp10), dan 5000 ke atas (Rp25). IDXAvg memvalidasi otomatis sesuai aturan terbaru bursa.",
  },
] as const;

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
