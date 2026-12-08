import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { images, site } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const title = "Farmveta – stogų dengimas Gargžduose ir Klaipėdos rajone";
const description =
  "UAB „Farmveta“ – stogų dengimas, renovacija, skardinimo darbai ir lietaus nuvedimo sistemos Gargžduose, Klaipėdoje ir visoje Vakarų Lietuvoje. Skambinkite +370 698 10615.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "stogų dengimas",
    "stogų dengimas Gargždai",
    "stogų dengimas Klaipėda",
    "stogų renovacija",
    "skardinimo darbai",
    "lietaus nuvedimo sistemos",
    "stogdengiai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "lt_LT",
    url: "/",
    siteName: "Farmveta",
    title,
    description,
    images: [{ url: images.og, width: 1200, height: 630, alt: "Stogų dengimas – Farmveta" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [images.og],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1f1b17",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}${images.og}`,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: site.cities.map((c) => ({ "@type": "City", name: c })),
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 51, maxValue: 100 },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <a className="skip" href="#turinys">
          Pereiti prie turinio
        </a>
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
