import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FloatingContactButton } from "@/components/floating-contact-button";
import { getLocale } from "@/lib/i18n";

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
    icon: "/sequence/Sh.jpg",
    shortcut: "/sequence/Sh.jpg",
    apple: "/sequence/Sh.jpg",
  },
  openGraph: {
    type: "website",
    siteName: "NAWQIL LOGISTICS",
    title: "نواقل الإمداد للخدمات اللوجستية",
    description: "خدمات الشحن والحلول اللوجستية للأفراد والشركات.",
    locale: "ar",
    images: [
      {
        url: "/sequence/Sh.jpg",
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
    images: ["/sequence/Sh.jpg"],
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

export default async function RootLayout({
  children,
}: Readonly<RootLayoutProps>): Promise<React.JSX.Element> {
  const locale = await getLocale();
  return (
    <html dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <body className={locale === "en" ? "font-english" : undefined}>
        <SiteHeader locale={locale} />
        <main>{children}</main>
        <SiteFooter locale={locale} />
        <FloatingContactButton locale={locale} />
      </body>
    </html>
  );
}
