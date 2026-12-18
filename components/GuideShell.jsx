import Link from "next/link";

// Moldura comum das páginas de guias: mesmo cabeçalho índigo e cartão branco das páginas About/FAQ.
export const C = {
  bg: "#FFFDB4",
  card: "#FFFFFF",
  cardBorder: "#E3D9A0",
  ink: "#23003F",
  sub: "#5A3E78",
  red: "#F94500",
  lilac: "#BCACCE",
};

const F = {
  en: { counter: "Cash counter", guides: "Guides", about: "About", privacy: "Privacy" },
  es: { counter: "Contador de efectivo", guides: "Guías", about: "Acerca de", privacy: "Privacidad" },
};

export default function GuideShell({ title, kicker, children, lang = "en" }) {
  const f = F[lang] || F.en;
  return (
    <div lang={lang} style={{ minHeight: "100vh", background: C.bg, color: C.ink }}>
      <div style={{ background: C.ink, padding: "26px 24px 30px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {kicker ? (
            <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 13, fontWeight: 700, color: C.lilac, marginBottom: 8 }}>
              {kicker}
            </div>
          ) : null}
          <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 30, lineHeight: 1.2, fontWeight: 800, color: C.bg, margin: 0 }}>
            {title}
          </h1>
        </div>
      </div>
      <div style={{ maxWidth: 720, margin: "24px auto 0", padding: "0 16px 60px" }}>
        {children}
        <div style={{ textAlign: "center", fontFamily: "Inter, system-ui, sans-serif", fontSize: 12, color: C.sub, padding: "32px 0 0" }}>
          CashSum © {new Date().getFullYear()}
          <div style={{ marginTop: 8 }}>
            <Link href="/" style={{ color: C.red, fontWeight: 700, textDecoration: "underline" }}>{f.counter}</Link>
            {" · "}
            <Link href="/guides" style={{ color: C.red, fontWeight: 700, textDecoration: "underline" }}>{f.guides}</Link>
            {" · "}
            <Link href="/about" style={{ color: C.red, fontWeight: 700, textDecoration: "underline" }}>{f.about}</Link>
            {" · "}
            <Link href="/privacy" style={{ color: C.red, fontWeight: 700, textDecoration: "underline" }}>{f.privacy}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
