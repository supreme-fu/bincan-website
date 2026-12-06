import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { QuoteModalProvider } from "@/components/QuoteModalProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BINCAN Commercial Refrigeration",
    template: "%s | BINCAN",
  },
  description:
    "Guangzhou Bincan Refrigeration Equipment Co., Ltd. (Est. 2014). Factory-direct commercial cube and crescent ice makers (36 to 850 kg/24h), refrigeration cabinets, fruit showcases, and custom stainless steel bar systems.",
  keywords: [
    "commercial ice maker manufacturer",
    "cube ice machine",
    "crescent ice maker",
    "commercial refrigerator",
    "custom stainless steel water bar",
    "milk tea shop bar equipment",
    "OEM commercial refrigeration China",
    "BINCAN refrigeration",
  ],
  openGraph: {
    title: "BINCAN Commercial Refrigeration",
    description:
      "Commercial ice machines, refrigeration cabinets, and custom turnkey beverage bar counters direct from our Guangzhou factory.",
    type: "website",
    siteName: "BINCAN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.companyLegalName,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    foundingDate: String(SITE_CONFIG.foundedYear),
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    sameAs: [SITE_CONFIG.social.facebook],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 7 Songzhuang Road, Liantang Village, Xinhua Street, Huadu District",
      addressLocality: "Guangzhou",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <QuoteModalProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
