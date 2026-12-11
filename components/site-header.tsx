"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/lib/site-data";

export function SiteHeader(): React.JSX.Element {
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
      { threshold: 0, rootMargin: "-5rem 0px 0px 0px" },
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
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`group grid size-10 shrink-0 place-items-center transition-colors xl:hidden ${foreground} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>

          <Link aria-label="كادر للخدمات اللوجستية - الرئيسية" className={`flex shrink-0 items-center gap-3 ${foreground}`} href="/">
            <span className="grid size-10 place-items-center border border-kader-yellow/80 bg-kader-yellow text-xl font-bold text-kader-navy">ك</span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-[0.08em]">KADER</span>
              <span className={`block text-[0.62rem] font-medium tracking-[0.2em] ${isTransparent ? "text-white/70" : "text-slate-500"}`}>LOGISTICS</span>
            </span>
          </Link>
        </div>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-5 xl:flex">
          {mainNavigation.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className={`whitespace-nowrap text-[0.78rem] font-semibold transition-colors duration-200 ${mutedForeground}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="inline-flex min-h-11 shrink-0 items-center justify-center bg-kader-yellow px-4 text-sm font-bold text-kader-navy transition-colors hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5" href="/quote">
          <span className="hidden sm:inline">اطلب عرض سعر</span>
          <span className="sm:hidden">عرض سعر</span>
        </Link>
      </div>

      {isMenuOpen && (
        <div id="mobile-primary-navigation" className="border-t border-slate-200 bg-white px-4 py-3 text-kader-navy shadow-xl xl:hidden">
          <nav aria-label="التنقل على الأجهزة الصغيرة" className="container-shell grid grid-cols-2 gap-x-5 gap-y-1">
            {mainNavigation.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={`border-b border-slate-100 py-3 text-sm font-semibold transition-colors hover:text-kader-blue ${pathname === item.href ? "text-kader-blue" : "text-slate-600"}`}
                href={item.href}
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
