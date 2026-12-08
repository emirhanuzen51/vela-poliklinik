import type { Metadata, Viewport } from "next";
import { Marcellus, Outfit } from "next/font/google";
import "./globals.css";
import { depts, site } from "@/lib/data";
import { Footer, Header } from "@/components/chrome";
import { FloatingContact, LocationMap } from "@/components/contact-dock";
import { SmoothScroll } from "@/components/motion";

const marcellus = Marcellus({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-marcellus", display: "swap" });
const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.site),
  title: { default: `${site.full} | ${site.district}, ${site.city}`, template: `%s | ${site.short}` },
  description: `${site.full}: ağız ve çene cerrahisi, ortodonti, pedodonti, periodontoloji, endodonti, protetik ve estetik diş hekimliği bölümleriyle ${site.district} / ${site.city}'da çok hekimli poliklinik.`,
  openGraph: { locale: "tr_TR", type: "website", siteName: site.full },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#faf7f2" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.full,
  url: site.site,
  telephone: site.phoneDisplay,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "TR" },
  medicalSpecialty: depts.map((d) => d.title),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${marcellus.variable} ${outfit.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-petrol focus:px-4 focus:py-2 focus:text-alabaster">İçeriğe geç</a>
        <SmoothScroll />
        <Header />
        <main id="icerik">{children}</main>
        <LocationMap />
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
