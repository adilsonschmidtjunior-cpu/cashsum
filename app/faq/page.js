import { getFaqContent } from "@/lib/aboutFaqContent";
import FaqBody from "@/components/FaqBody";

// Página estática: o idioma (?lang=) é aplicado no navegador, porque o site é exportado como arquivos fixos.
const content = getFaqContent(undefined);

export const metadata = {
  title: `${content.title} – CashSum`,
  alternates: {
    canonical: "https://cashsum.app/faq",
  },
  description: content.items[0]?.a || "",
};

export default function FaqPage() {
  return <FaqBody />;
}
