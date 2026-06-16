import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL } from "./site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Christine Closes LA | Christine Edwards Real Estate",
    template: "%s | Christine Edwards",
  },
  description:
    "Christine Closes LA. You Open the Next Chapter. Real estate guidance across the San Gabriel Valley and NELA.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Christine Edwards Real Estate",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const agentJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Christine Edwards",
  url: SITE_URL,
  image: `${SITE_URL}/headshots/christine-headshot.jpg`,
  sameAs: ["https://www.instagram.com/christineclosesla/"],
  telephone: "+1-818-384-6890",
  email: "christine.edwards@theagencyre.com",
  areaServed: [
    "San Gabriel Valley",
    "Pasadena",
    "Northeast Los Angeles",
  ],
  memberOf: {
    "@type": "Organization",
    name: "The Agency",
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CA DRE License",
    value: "01973089",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <link rel="author" href="/humans.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agentJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
