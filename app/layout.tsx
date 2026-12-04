import type { Metadata } from "next";
import { Poppins, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { MessageCircle } from "lucide-react";
import { WA, MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const texto = Poppins({ variable: "--font-texto", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["italic", "normal"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website" },
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: MARCA, url: `${SITE_URL}/`, telephone: "+34 623 201 011",
  description: "Agentes de IA, chatbots de WhatsApp y voz y automatización de procesos para empresas.",
  address: { "@type": "PostalAddress", streetAddress: "Calle Joaquín María López, 26", addressLocality: "Madrid", postalCode: "28015", addressCountry: "ES" }, areaServed: "España",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${texto.variable} ${serif.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        {children}
        <a className="af-wa" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={26} /></a>
      </body>
    </html>
  );
}
