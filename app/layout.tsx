import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const englishFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-english",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "كادر للخدمات اللوجستية | KADER LOGISTICS",
    template: "%s | KADER LOGISTICS",
  },
  description:
    "خدمات الشحن والحلول اللوجستية للأفراد والشركات. تعرّف على خدمات كادر واطلب عرض سعر.",
  applicationName: "KADER LOGISTICS",
  openGraph: {
    type: "website",
    siteName: "KADER LOGISTICS",
    title: "كادر للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    locale: "ar",
  },
  twitter: {
    card: "summary_large_image",
    title: "كادر للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
  },
};

export const viewport: Viewport = {
  themeColor: "#10243A",
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>): React.JSX.Element {
  return (
    <html
      dir="rtl"
      lang="ar"
      className={`${arabicFont.variable} ${englishFont.variable}`}
    >
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
