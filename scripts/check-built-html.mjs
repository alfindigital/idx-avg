// Gagal bila HTML mentah rute publik < 100 kata atau tag SEO hilang.
import fs from "node:fs";

const SITE = "https://avg.lotmetrik.my.id";
const MIN_WORDS = 100;
const ROUTES = [
  { path: "/", file: "dist/client/index.html", faq: true },
  { path: "/buat", file: "dist/client/buat/index.html" },
  { path: "/kalkulator-ara-arb", file: "dist/client/kalkulator-ara-arb/index.html" },
];

const errors = [];
for (const r of ROUTES) {
  if (!fs.existsSync(r.file)) {
    errors.push(`${r.path}: ${r.file} tidak ada`);
    continue;
  }
  const html = fs.readFileSync(r.file, "utf8");
  const body = (html.match(/<body[\s\S]*?<\/body>/i)?.[0] ?? "")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  const words = body.split(/\s+/).filter(Boolean).length;
  const need = [
    ["title", /<title>[^<]{5,}<\/title>/],
    ["meta description", /<meta name="description" content="[^"]{20,}"/],
    ["canonical", new RegExp(`<link rel="canonical" href="${SITE}${r.path === "/" ? "/" : r.path}"`)],
    ["og:title", /<meta property="og:title"/],
    ["og:description", /<meta property="og:description"/],
    ["og:url", /<meta property="og:url"/],
    ["og:image", /<meta property="og:image" content="https:\/\/avg\.lotmetrik\.my\.id\//],
    ["JSON-LD", /<script type="application\/ld\+json"/],
  ];
  if (r.faq) need.push(["JSON-LD FAQPage", /"@type":"FAQPage"/], ["JSON-LD WebApplication", /"@type":"WebApplication"/]);
  if (words < MIN_WORDS) errors.push(`${r.path}: hanya ${words} kata (min ${MIN_WORDS})`);
  for (const [name, re] of need) if (!re.test(html)) errors.push(`${r.path}: tag ${name} hilang`);
  if (/lovable\.app/.test(html)) errors.push(`${r.path}: masih memuat lovable.app`);
  console.log(`[check] ${r.path}: ${words} kata`);
}
for (const f of ["sitemap.xml", "robots.txt", "llms.txt", "sw.js"]) {
  if (!fs.existsSync(`dist/client/${f}`)) errors.push(`dist/client/${f} tidak ada`);
}
if (errors.length) {
  console.error("[check] GAGAL:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("[check] OK");
