import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Calculator } from "@/components/calculator";
import { SeoContent } from "@/components/seo-content";
import { faqJsonLd } from "@/lib/faq";

const numish = z.union([z.string(), z.number()]).optional().catch(undefined);

const searchSchema = z
  .object({
    avg: numish,
    lot: numish,
    harga: numish,
    lotTambah: numish,
    target: numish,
    t: z.string().optional().catch(undefined),
  })
  .catch({});

const SITE = "https://avg.lotmetrik.my.id";
const OG_IMAGE = `${SITE}/og.jpg`;

export const Route = createFileRoute("/")({
  component: Index,
  validateSearch: searchSchema,
  head: () => {
    const ogImage = OG_IMAGE;
    return {
      meta: [
        { title: "IDXAvg — Kalkulator Rata-rata Saham IDX" },
        {
          name: "description",
          content:
            "Hitung harga rata-rata & lot tambahan sebelum beli saham IDX. Auto tick-size, mobile-first, gratis.",
        },
        { property: "og:title", content: "IDXAvg — Kalkulator Rata-rata Saham IDX" },
        {
          property: "og:description",
          content:
            "Hitung harga rata-rata & lot tambahan sebelum beli saham IDX. Auto tick-size, mobile-first, gratis.",
        },
        { property: "og:url", content: `${SITE}/` },
        { property: "og:type", content: "website" },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "IDXAvg — Kalkulator Rata-rata Saham IDX" },
        {
          name: "twitter:description",
          content:
            "Hitung harga rata-rata & lot tambahan sebelum beli saham IDX. Auto tick-size, mobile-first, gratis.",
        },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: `${SITE}/` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "IDXAvg",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript. Requires HTML5.",
            description:
              "Kalkulator rata-rata saham IDX — hitung harga rata-rata & lot tambahan sebelum beli, dengan auto tick-size.",
            url: `${SITE}/`,
            inLanguage: "id-ID",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(faqJsonLd()),
        },
      ],
    };
  },
});

function Index() {
  return (
    <>
      <Calculator />
      <SeoContent />
    </>
  );
}
