import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const logoUrl = "https://nawqil-logistics.onrender.com/sequence/Logo.png";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "نواقل الإمداد | NAWQIL LOGISTICS",
    template: "%s | NAWQIL LOGISTICS",
  },
  description:
    "خدمات الشحن والحلول اللوجستية للأفراد والشركات. تعرّف على خدمات نواقل الإمداد واطلب عرض سعر.",
  applicationName: "NAWQIL LOGISTICS",
  icons: {
    icon: [{ url: "/sequence/Logo.png", type: "image/png" }],
    shortcut: ["/sequence/Logo.png"],
    apple: [{ url: "/sequence/Logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "NAWQIL LOGISTICS",
    title: "نواقل الإمداد للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    locale: "ar",
    images: [
      {
        url: logoUrl,
        width: 906,
        height: 911,
        alt: "شعار نواقل الإمداد - NAWQIL LOGISTICS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نواقل الإمداد للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    images: [logoUrl],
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
