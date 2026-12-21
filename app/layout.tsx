import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { publisher } from "@/lib/adsense";
import Bezoek from "@/components/Bezoek";
import sitemap from "./sitemap";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  ...(publisher ? { other: { "google-adsense-account": "ca-" + publisher } } : {}),
  metadataBase: new URL(SITE.url),
  title: {
    default: "Gratis zzp calculators | BerekenZZP.nl",
    template: "%s | BerekenZZP.nl",
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: SITE.name,
  },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      inLanguage: "nl-NL",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <a href="#hoofdinhoud" className="skip-link">Direct naar de inhoud</a>
        <Header />
        <main id="hoofdinhoud" tabIndex={-1} className="flex-1 scroll-mt-20">{children}</main>
        <Footer />
        <Bezoek paden={sitemap().map(item => new URL(item.url).pathname)} />
      </body>
    </html>
  );
}
