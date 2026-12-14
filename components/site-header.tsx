"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/lib/site-data";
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

  const isActive = (href: string): boolean => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const headerSurface = isTransparent
    ? "xl:border-transparent xl:bg-transparent xl:backdrop-blur-0 xl:shadow-none"
    : "xl:border-white/20 xl:bg-[#10243A]/[0.78] xl:backdrop-blur-2xl xl:shadow-[0_8px_30px_rgba(5,18,32,0.28)]";

  return (
    <header
      className={`fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-[76rem] rounded-full border border-white/20 bg-[#10243A]/60 shadow-[0_10px_35px_rgba(5,18,32,0.18)] backdrop-blur-2xl transition-[background-color,border-color,box-shadow] duration-300 xl:top-0 xl:w-full xl:max-w-none xl:rounded-none xl:border-x-0 xl:border-t-0 ${headerSurface}`}
    >
      <div dir="ltr" className="mx-auto flex min-h-[60px] w-full max-w-[76rem] items-center justify-between gap-5 px-3 sm:px-4 xl:min-h-[5rem] xl:px-6">
        <Link
          aria-label={t(locale, "نواقل الإمداد - الرئيسية")}
          className="flex min-w-0 shrink-0 items-center gap-3 text-white"
          href="/"
        >
          <Image
            src="/sequence/Logo.png"
            alt={t(locale, "شعار نواقل الإمداد")}
            width={48}
            height={48}
            priority
            className="size-10 shrink-0 object-contain sm:size-11"
          />
          <span className="hidden leading-tight xl:block">
            <span className="block text-base font-extrabold tracking-normal sm:text-lg">{t(locale, "نواقل الإمداد")}</span>
            <span dir="ltr" className="mt-0.5 block text-[0.62rem] font-semibold tracking-[0.18em] text-white/70">NAWQIL LOGISTICS</span>
          </span>
        </Link>

        <nav aria-label={t(locale, "التنقل الرئيسي")} dir={locale === "ar" ? "rtl" : "ltr"} className="hidden items-center gap-2 xl:flex">
          {mainNavigation.map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className={isActive(item.href) ? "relative whitespace-nowrap rounded-full bg-white/15 px-3 py-2 text-[0.78rem] font-semibold text-kader-yellow shadow-[inset_0_0_0_1px_rgba(245,184,46,0.32)]" : "whitespace-nowrap rounded-full px-3 py-2 text-[0.78rem] font-semibold text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white"}
              href={item.href}
              key={item.href}
            >
              {t(locale, item.label)}
              {isActive(item.href) ? <span aria-hidden="true" className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-kader-yellow" /> : null}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? t(locale, "إغلاق القائمة") : t(locale, "فتح القائمة")}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#10243A] shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow xl:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-primary-navigation"
          className="absolute inset-x-0 top-[calc(100%+0.65rem)] rounded-3xl border border-white/15 bg-[#10243A]/90 px-4 py-3 text-white shadow-[0_18px_45px_rgba(5,18,32,0.3)] backdrop-blur-2xl xl:hidden"
        >
          <nav aria-label={t(locale, "التنقل على الأجهزة الصغيرة")} className="grid grid-cols-2 gap-x-5 gap-y-1">
            {mainNavigation.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={`border-b border-white/10 py-3 text-sm font-semibold transition-colors hover:text-kader-yellow ${isActive(item.href) ? "text-kader-yellow" : "text-white/85"}`}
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
