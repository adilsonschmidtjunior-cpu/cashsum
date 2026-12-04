import { getAboutContent } from "@/lib/aboutFaqContent";
import AboutBody from "@/components/AboutBody";

// Página estática: o idioma (?lang=) é aplicado no navegador, porque o site é exportado como arquivos fixos.
const content = getAboutContent(undefined);

export const metadata = {
  title: `${content.title} – CashSum`,
  alternates: {
    canonical: "https://cashsum.app/about",
  },
  description: content.paragraphs[0],
};

export default function AboutPage() {
  return <AboutBody />;
}
