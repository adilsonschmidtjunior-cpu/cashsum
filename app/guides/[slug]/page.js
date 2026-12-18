import Link from "next/link";
import { GUIDES, getGuide } from "@/lib/guides";
import { CURRENCIES } from "@/lib/currencies";
import GuideShell, { C } from "@/components/GuideShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  return {
    title: `${g.title} – CashSum`,
    description: g.description,
    alternates: { canonical: `https://cashsum.app/guides/${g.slug}` },
  };
}

const body = { fontFamily: "Inter, system-ui, sans-serif", fontSize: 16, lineHeight: 1.7, color: C.sub };
const h2 = { fontFamily: "Sora, sans-serif", fontSize: 21, fontWeight: 700, color: C.ink, margin: "28px 0 10px" };
const L = {
  en: { kicker: "CashSum guide", cta: "Count your cash now", more: "More guides" },
  es: { kicker: "Guía de CashSum", cta: "Cuenta tu dinero ahora", more: "Más guías" },
};
const cell = { borderBottom: `1px solid ${C.cardBorder}`, padding: "8px 10px", textAlign: "left" };

function Block({ b }) {
  return (
    <section>
      <h2 style={h2}>{b.h}</h2>
      {(b.p || []).map((t, i) => (
        <p key={i} style={body}>{t}</p>
      ))}
      {b.list ? (
        <ul style={{ ...body, paddingLeft: 22 }}>
          {b.list.map((t, i) => <li key={i} style={{ marginBottom: 6 }}>{t}</li>)}
        </ul>
      ) : null}
      {b.steps ? (
        <ol style={{ ...body, paddingLeft: 22 }}>
          {b.steps.map((t, i) => <li key={i} style={{ marginBottom: 8 }}>{t}</li>)}
        </ol>
      ) : null}
      {b.table ? (
        <div style={{ overflowX: "auto", margin: "8px 0 4px" }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontFamily: "Inter, system-ui, sans-serif", fontSize: 15, color: C.ink }}>
            <thead>
              <tr>{b.table.head.map((t, i) => <th key={i} style={{ ...cell, fontWeight: 700, background: "#F7F2C9" }}>{t}</th>)}</tr>
            </thead>
            <tbody>
              {b.table.rows.map((r, i) => (
                <tr key={i}>{r.map((t, j) => <td key={j} style={cell}>{t}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  const lang = g.lang || "en";
  const t = L[lang];
  const others = GUIDES.filter((x) => x.slug !== g.slug && (x.lang || "en") === lang);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    inLanguage: lang,
    description: g.description,
    author: { "@type": "Organization", name: "CashSum" },
    publisher: { "@type": "Organization", name: "CashSum" },
    mainEntityOfPage: `https://cashsum.app/guides/${g.slug}`,
  };
  return (
    <GuideShell title={g.title} kicker={t.kicker} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article style={{ background: C.card, border: `1.5px solid ${C.cardBorder}`, borderRadius: 20, padding: "8px 22px 22px" }}>
        {g.intro.map((t, i) => (
          <p key={i} style={body}>{t}</p>
        ))}
        {g.blocks.map((b, i) => <Block key={i} b={b} />)}
      </article>

      <div style={{ background: C.ink, color: C.bg, borderRadius: 20, padding: "18px 20px", marginTop: 20 }}>
        <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 10 }}>{t.cta}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {g.calc.filter((k) => CURRENCIES[k]).map((k) => (
            <Link
              key={k}
              href={`/${k}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.bg, color: C.ink, borderRadius: 999, padding: "8px 14px", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 700, fontSize: 14, textDecoration: "none" }}
            >
              <img src={`https://flagcdn.com/24x18/${CURRENCIES[k].flagCode}.png`} width="24" height="18" alt="" style={{ borderRadius: 2 }} />
              {CURRENCIES[k].nome}
            </Link>
          ))}
        </div>
      </div>

      <h2 style={h2}>{t.more}</h2>
      <ul style={{ ...body, paddingLeft: 22 }}>
        {others.map((o) => (
          <li key={o.slug} style={{ marginBottom: 6 }}>
            <Link href={`/guides/${o.slug}`} style={{ color: C.red, fontWeight: 600 }}>{o.title}</Link>
          </li>
        ))}
      </ul>
    </GuideShell>
  );
}
