import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// Troque pelo endereço definitivo assim que o site for publicado.
// É o que faz o cartão de compartilhamento aparecer no WhatsApp e nas redes.
const SITE = "https://hub-logistico-regiao-central.vercel.app";

const TITULO = "Hub Logístico da Região Central — Santa Maria";
const DESCRICAO =
  "4,4 milhões de toneladas por ano já passam por Santa Maria. O estudo do hub logístico da Região Central do Rio Grande do Sul: quanta carga existe, o que falta na região e de que tamanho precisa ser.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITULO, template: "%s · Hub Logístico da Região Central" },
  description: DESCRICAO,
  applicationName: "Hub Logístico da Região Central",
  authors: [{ name: "Secretaria de Desenvolvimento Econômico e Inovação de Santa Maria" }],
  keywords: [
    "hub logístico", "Santa Maria", "Região Central", "Rio Grande do Sul",
    "porto seco", "REDEX", "Malha Sul", "logística", "Porto de Rio Grande",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE,
    siteName: "Hub Logístico da Região Central",
    title: TITULO,
    description: DESCRICAO,
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRICAO },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#4a1a5e" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap"
        />
      </head>
      <body>
        <a href="#conteudo" className="pular">Pular para o conteúdo</a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
