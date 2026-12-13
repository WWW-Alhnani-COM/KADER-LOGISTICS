import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const siteUrl = "https://nawqil-logistics.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "نواقل الإمداد | NAWQIL LOGISTICS",
    template: "%s | NAWQIL LOGISTICS",
  },
  description:
    "خدمات الشحن والحلول اللوجستية للأفراد والشركات. تعرّف على خدمات نواقل الإمداد واطلب عرض سعر.",
  applicationName: "NAWQIL LOGISTICS",
  icons: {
    icon: "/sequence/Logo.png",
    shortcut: "/sequence/Logo.png",
    apple: "/sequence/Logo.png",
  },
  openGraph: {
    type: "website",
    siteName: "NAWQIL LOGISTICS",
    title: "نواقل الإمداد للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    locale: "ar",
    images: [
      {
        url: "/sequence/Logo.png",
        width: 906,
        height: 911,
        alt: "شعار نواقل الإمداد",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نواقل الإمداد للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    images: ["/sequence/Logo.png"],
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
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
