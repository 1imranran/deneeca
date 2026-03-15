import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/ui";
import { SiteMobileBar } from "@/components/site-mobile-bar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} | Kocaeli Geneli Hızlı Servis Talebi`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  keywords: [
    "Kocaeli ECA servisi",
    "ECA kombi servisi",
    "ECA kombi bakımı",
    "ECA kombi tamiri",
    "İzmit kombi servisi",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Kocaeli Geneli Hızlı Servis Talebi`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Kocaeli Geneli Hızlı Servis Talebi`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} ${manrope.variable} bg-slate-50 font-sans text-slate-900 antialiased`}>
        <SiteHeader />
        {children}
        <Footer
          phone={siteConfig.phoneDisplay}
          phoneHref={siteConfig.phoneHref}
          whatsappHref={siteConfig.whatsappHref}
        />
        <SiteMobileBar />
      </body>
    </html>
  );
}
