import { createFileRoute } from "@tanstack/react-router";
import { Calculator } from "@/components/calculator";
import { SeoContent } from "@/components/seo-content";

export const Route = createFileRoute("/buat")({
  component: BuatPage,
  head: () => ({
    meta: [
      { title: "Hitung Rata-rata Saham — IDXAvg" },
      {
        name: "description",
        content:
          "Buka langsung kalkulator rata-rata saham IDX. Hitung rata-rata turun, lot tambahan, dan break-even dengan auto tick-size.",
      },
      {
        property: "og:title",
        content: "Hitung Rata-rata Saham — IDXAvg",
      },
      {
        property: "og:description",
        content:
          "Buka langsung kalkulator rata-rata saham IDX. Hitung rata-rata turun, lot tambahan, dan break-even dengan auto tick-size.",
      },
      { property: "og:url", content: "https://avg.lotmetrik.my.id/buat/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://avg.lotmetrik.my.id/buat/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Beranda",
              item: "https://avg.lotmetrik.my.id/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Hitung Rata-rata",
              item: "https://avg.lotmetrik.my.id/buat/",
            },
          ],
        }),
      },
    ],
  }),
});

function BuatPage() {
  return (
    <>
      <Calculator />
      <SeoContent />
    </>
  );
}
