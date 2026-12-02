import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { brand } from "@/lib/brand";
import { editorial } from "@/lib/images";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s — ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  keywords: [
    "premium Indian fashion",
    "modern essentials",
    "oversized tees",
    "linen shirts",
    "streetwear India",
    "small-run clothing",
    "Kairo",
  ],
  authors: [{ name: brand.legalName }],
  creator: brand.legalName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: brand.siteUrl,
    siteName: brand.name,
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
    images: [
      {
        url: editorial("1469334031218-e382a71b716b", 1200, 630),
        width: 1200,
        height: 630,
        alt: "Kairo Winter 2026 campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
    images: [editorial("1469334031218-e382a71b716b", 1200, 630)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#f2efe8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: brand.name,
  legalName: brand.legalName,
  url: brand.siteUrl,
  email: brand.email,
  telephone: brand.phone,
  description: brand.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.address.line1,
    addressLocality: brand.address.city,
    addressRegion: brand.address.state,
    postalCode: brand.address.pincode,
    addressCountry: "IN",
  },
  sameAs: [brand.instagram],
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${instrument.variable} ${manrope.variable}`}>
      <body className="min-h-svh antialiased">
        <a
          href="#main"
          className="sr-only z-[200] bg-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
      </body>
    </html>
  );
}
