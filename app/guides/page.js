import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import GuideShell, { C } from "@/components/GuideShell";

export const metadata = {
  title: "Cash Handling Guides – CashSum",
  description:
    "Practical guides on counting cash, cashing up a till, coin roll values, spotting counterfeit notes and choosing the right cash float. Guías en español incluidas.",
  alternates: { canonical: "https://cashsum.app/guides" },
};

export default function GuidesIndex() {
  return (
    <GuideShell title="Cash handling guides" kicker="CashSum guides">
      <p style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 16, lineHeight: 1.7, color: C.sub, marginTop: 0 }}>
        Short, practical guides for anyone who handles cash: shop owners, cashiers, market traders, treasurers of clubs and
        anyone counting a jar of coins.
      </p>
      {[
        ["en", null],
        ["es", "Guías en español"],
      ].map(([lang, heading]) => (
        <div key={lang} lang={lang}>
          {heading ? (
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 21, fontWeight: 700, color: C.ink, margin: "28px 0 12px" }}>{heading}</h2>
          ) : null}
          <div style={{ display: "grid", gap: 12 }}>
            {GUIDES.filter((g) => (g.lang || "en") === lang).map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                style={{
                  display: "block",
                  background: C.card,
                  border: `1.5px solid ${C.cardBorder}`,
                  borderRadius: 16,
                  padding: "16px 18px",
                  textDecoration: "none",
                  color: C.ink,
                }}
              >
                <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{g.title}</div>
                <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 14, lineHeight: 1.6, color: C.sub }}>{g.description}</div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </GuideShell>
  );
}
