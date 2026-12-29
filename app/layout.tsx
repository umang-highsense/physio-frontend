import type { Metadata, Viewport } from "next";
import { Gabarito, Hind_Vadodara } from "next/font/google";
import { BookBar } from "@/components/BookBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/ui";
import { listingUrl, site } from "@/lib/site";
import "./globals.css";

const display = Gabarito({ subsets: ["latin"], variable: "--display" });
const body = Hind_Vadodara({ subsets: ["latin", "gujarati"], weight: ["400", "500", "600"], variable: "--body" });

export const metadata: Metadata = {
  title: { default: `${site.name}, Mota Varachha, Surat`, template: `%s | ${site.shortName}, Surat` },
  description: "Physiotherapy, stroke rehabilitation and guided weight loss at Platinum Point, Sudama Chowk, Mota Varachha, Surat.",
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const a = site.address;
const jsonLd = {
  "@context": "https://schema.org", "@type": "MedicalClinic", name: site.name, medicalSpecialty: "Physiotherapy", hasMap: listingUrl,
  address: { "@type": "PostalAddress", streetAddress: `${a.unit}, ${a.landmark}, ${a.area}`, addressLocality: a.city, addressRegion: a.state, postalCode: a.pin, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  ...(site.phone && { telephone: `+${site.phone}` }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers><Header /><main id="main">{children}</main><Footer /><BookBar /></Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
