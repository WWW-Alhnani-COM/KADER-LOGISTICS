"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/lib/site-data";
import { LanguageSwitcher } from "@/components/language-switcher";
import { t, type Locale } from "@/lib/messages";

export function SiteHeader({ locale }: { locale: Locale }): React.JSX.Element {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isOverHero, setIsOverHero] = useState(isHomePage);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isTransparent = isHomePage && isOverHero;

  useEffect(() => {
    setIsMenuOpen(false);

    if (!isHomePage) {
      setIsOverHero(false);
      return;
    }

    const hero = document.getElementById("home-hero-sequence");
    if (!hero) {
      setIsOverHero(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsOverHero(entry.isIntersecting),
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHomePage, pathname]);

  const foreground = isTransparent ? "text-white" : "text-kader-navy";
  const mutedForeground = isTransparent
    ? "text-white/80 hover:text-kader-yellow"
    : "text-slate-600 hover:text-kader-navy";
  const headerSurface = isTransparent
    ? "border-transparent bg-transparent"
    : "border-slate-200/70 bg-white/95 shadow-[0_8px_30px_rgba(16,36,58,0.08)] backdrop-blur-xl";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${headerSurface}`}>
      <div className="container-shell flex min-h-[5rem] items-center justify-between gap-5">
        <button
          type="button"
          aria-label={isMenuOpen ? t(locale, "إغلاق القائمة") : t(locale, "فتح القائمة")}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`group grid size-10 shrink-0 place-items-center transition-colors xl:hidden ${foreground} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>

        <nav aria-label={t(locale, "التنقل الرئيسي")} className="hidden items-center gap-5 xl:flex">
          {mainNavigation.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className={`whitespace-nowrap text-[0.78rem] font-semibold transition-colors duration-200 ${mutedForeground}`}
              href={item.href}
              key={item.href}
            >
              {t(locale, item.label)}
            </Link>
          ))}
        </nav>

        <Link aria-label={t(locale, "نواقل الإمداد - الرئيسية")} className={`flex shrink-0 items-center gap-3 ${foreground}`} href="/">
          <Image
            src="/sequence/Logo.png"
            alt={t(locale, "شعار نواقل الإمداد")}
            width={48}
            height={48}
            priority
            className="size-11 shrink-0 object-contain"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-extrabold tracking-normal sm:text-lg">{t(locale, "نواقل الإمداد")}</span>
            <span dir="ltr" className={`mt-0.5 block text-[0.62rem] font-semibold tracking-[0.18em] ${isTransparent ? "text-white/75" : "text-slate-500"}`}>NAWQIL LOGISTICS</span>
          </span>
        </Link>
        <LanguageSwitcher locale={locale} />
      </div>

      {isMenuOpen && (
        <div id="mobile-primary-navigation" className="border-t border-slate-200 bg-white px-4 py-3 text-kader-navy shadow-xl xl:hidden">
          <nav aria-label={t(locale, "التنقل على الأجهزة الصغيرة")} className="container-shell grid grid-cols-2 gap-x-5 gap-y-1">
            {mainNavigation.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={`border-b border-slate-100 py-3 text-sm font-semibold transition-colors hover:text-kader-blue ${pathname === item.href ? "text-kader-blue" : "text-slate-600"}`}
                href={item.href}
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {t(locale, item.label)}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
