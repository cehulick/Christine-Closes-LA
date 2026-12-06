import type { Metadata } from "next";
import { Roboto, Noto_Serif_Display } from "next/font/google";
import { EMAIL, SITE_URL } from "./site";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

const notoSerifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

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
  email: EMAIL,
  areaServed: [
    "San Gabriel Valley",
    "Pasadena",
    "Northeast Los Angeles",
  ],
  memberOf: {
    "@type": "Organization",
    name: "Berkshire Hathaway HomeServices California Properties",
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
    <html lang="en" className={`${roboto.variable} ${notoSerifDisplay.variable}`}>
      <body className="font-sans antialiased">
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
