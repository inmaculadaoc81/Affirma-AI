import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const texto = Inter({ variable: "--font-texto", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website" },
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: MARCA, url: `${SITE_URL}/`, telephone: "+34 696 66 05 98",
  description: "Agentes de IA, chatbots de WhatsApp y voz y automatización de procesos para empresas.",
  address: { "@type": "PostalAddress", streetAddress: "Calle Blasco de Garay 63, Local 2", addressLocality: "Madrid", postalCode: "28015", addressCountry: "ES" }, areaServed: "España",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={texto.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        {children}
      </body>
    </html>
  );
}
