"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Grade de moedas da página inicial. A ordem padrão vem pronta do servidor (igual para todos e para o Google);
// no navegador, a moeda do país do visitante sobe para o primeiro lugar e ganha destaque.
export default function CurrencyGrid({ items, countryMap, colors }) {
  const [target, setTarget] = useState(null);
  useEffect(() => {
    try {
      const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
      for (const l of langs) {
        const region = (l || "").split("-")[1];
        if (region && countryMap[region.toUpperCase()]) {
          setTarget(countryMap[region.toUpperCase()]);
          return;
        }
      }
    } catch (e) {}
  }, [countryMap]);
  const list = target ? [...items].sort((a, b) => (b.k === target ? 1 : 0) - (a.k === target ? 1 : 0)) : items;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: 12,
        marginBottom: 24,
      }}
    >
      {list.map(({ k, nome, flagCode }) => (
        <Link
          key={k}
          href={`/${k}`}
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 700,
            fontSize: 14,
            padding: "14px 16px",
            borderRadius: 16,
            border: k === target ? `2px solid ${colors.red}` : `1.5px solid ${colors.cardBorder}`,
            background: colors.card,
            color: colors.ink,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 4px 12px rgba(35,0,63,0.06)",
          }}
        >
          <img
            src={`https://flagcdn.com/24x18/${flagCode}.png`}
            alt=""
            width="24"
            height="18"
            style={{ borderRadius: 3, flexShrink: 0 }}
          />
          {nome}
        </Link>
      ))}
    </div>
  );
}
