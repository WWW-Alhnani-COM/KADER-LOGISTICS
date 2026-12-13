import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FloatingContactButton } from "@/components/floating-contact-button";
import { getLocale, t } from "@/lib/i18n";

const siteUrl = "https://nawqil-logistics.onrender.com";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const isArabic = locale === "ar";
  const title = isArabic ? "نواقل الإمداد | NAWQIL LOGISTICS" : "NAWQIL LOGISTICS | Freight & Logistics";
  const description = isArabic
    ? "خدمات الشحن والحلول اللوجستية للأفراد والشركات. تعرّف على خدمات نواقل الإمداد واطلب عرض سعر."
    : "Freight and logistics services for individuals and businesses. Explore NAWQIL services and request a shipping quote.";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: isArabic ? "%s | NAWQIL LOGISTICS" : "%s | NAWQIL LOGISTICS" },
    description,
    applicationName: "NAWQIL LOGISTICS",
    icons: { icon: "/sequence/Sh.jpg", shortcut: "/sequence/Sh.jpg", apple: "/sequence/Sh.jpg" },
    openGraph: {
      type: "website",
      siteName: "NAWQIL LOGISTICS",
      title: isArabic ? "نواقل الإمداد للخدمات اللوجستية" : "NAWQIL LOGISTICS Freight Services",
      description,
      locale: isArabic ? "ar" : "en_US",
      images: [{ url: "/sequence/Sh.jpg", width: 906, height: 911, alt: isArabic ? "شعار نواقل الإمداد" : "NAWQIL Logistics logo" }],
    },
    twitter: {
      card: "summary_large_image",
      title: isArabic ? "نواقل الإمداد للخدمات اللوجستية" : "NAWQIL LOGISTICS Freight Services",
      description,
      images: ["/sequence/Sh.jpg"],
    },
  };
}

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
