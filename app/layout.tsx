import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { BookBar } from "@/components/BookBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Motion";
import { listingUrl, site } from "@/lib/site";
import "./globals.css";

const display = Poppins({ subsets: ["latin"], weight: ["500", "600"], variable: "--display" });
const body = Inter({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  title: { default: "Physio Joy | Physiotherapy clinic in Mota Varachha, Surat", template: "%s | Physio Joy, Surat" },
  description: "Physio Joy offers orthopedic, sports, neurological and post-surgical physiotherapy at Platinum Point, Mota Varachha, Surat. Book an appointment.",
  openGraph: { siteName: "Physio Joy", type: "website", locale: "en_IN" },
};
export const viewport: Viewport = { themeColor: "#eff8f5", colorScheme: "light" };

const a = site.address;
const jsonLd = {
  "@context": "https://schema.org", "@type": "MedicalClinic", name: "Physio Joy", medicalSpecialty: "Physiotherapy", hasMap: listingUrl,
  address: { "@type": "PostalAddress", streetAddress: `${a.unit}, ${a.landmark}, ${a.area}`, addressLocality: a.city, addressRegion: a.state, postalCode: a.pin, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  ...(site.phone && { telephone: `+${site.phone}` }), ...(site.email && { email: site.email }),
};
// Shows the opening screen only once per visit.
const once = `try{if(sessionStorage.seen)document.documentElement.classList.add("seen");sessionStorage.seen=1;setTimeout(function(){document.documentElement.classList.add("seen")},2600)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: once }} />
        <div className="loader" aria-hidden="true">
          <svg viewBox="-36 -24 72 178">{[3, 2, 1, 0].map((n, i) => <g key={n} transform={`translate(0 ${n * 40})`}><path style={{ animationDelay: `${0.08 + i * 0.13}s` }} d="M-20 -8L0 5L20 -8M0 5V11" /></g>)}</svg>
          <b>PHYSIO JOY</b><i />
        </div>
        <a className="fixed left-4 top-[-80px] z-[70] rounded-xl bg-white px-4 py-3 focus:top-4" href="#main">Skip to content</a>
        <Providers><Header /><main id="main">{children}</main><Footer /><BookBar /></Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
