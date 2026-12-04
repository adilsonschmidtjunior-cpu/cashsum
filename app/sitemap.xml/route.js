import { CURRENCIES } from "@/lib/currencies";

export const dynamic = "force-static";
export async function GET() {
  const base = "https://cashsum.app";
  // Sem "lastmod": antes ele mudava a cada visita do Google (data de agora),
  // o que diz ao Google que todas as páginas mudaram sempre — e ele passa a
  // ignorar o sinal. Melhor não declarar do que declarar errado.

  const staticUrls = [
    { loc: base, changefreq: "monthly", priority: "1.0" },
    { loc: `${base}/about`, changefreq: "yearly", priority: "0.3" },
    { loc: `${base}/faq`, changefreq: "yearly", priority: "0.3" },
    { loc: `${base}/privacy`, changefreq: "yearly", priority: "0.3" },
  ];

  const currencyUrls = Object.entries(CURRENCIES)
    .filter(([, config]) => !config.hidden)
    .map(([slug]) => ({
      loc: `${base}/${slug}`,
      changefreq: "monthly",
      priority: "0.8",
    }));

  const allUrls = [...staticUrls, ...currencyUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
