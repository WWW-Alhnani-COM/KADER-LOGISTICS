import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "كادر للخدمات اللوجستية | KADER LOGISTICS",
    template: "%s | KADER LOGISTICS",
  },
  description:
    "خدمات الشحن والحلول اللوجستية للأفراد والشركات. تعرّف على خدمات كادر واطلب عرض سعر.",
  applicationName: "KADER LOGISTICS",
  metadataBase: new URL("https://kader-logistics.example"),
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
    <html dir="rtl" lang="ar">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
