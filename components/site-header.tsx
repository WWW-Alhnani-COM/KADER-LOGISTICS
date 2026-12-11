const navigationItems = [
  { label: "الرئيسية", href: "#home" },
  { label: "خدماتنا", href: "#services" },
  { label: "لماذا كادر", href: "#approach" },
  { label: "تواصل معنا", href: "#contact" },
] as const;

export function SiteHeader(): React.JSX.Element {
  return (
    <header className="relative z-20 border-b border-slate-200/80 bg-white">
      <div className="container-shell flex min-h-[5.25rem] items-center justify-between gap-6">
        <a
          aria-label="كادر للخدمات اللوجستية - الرئيسية"
          className="flex shrink-0 items-center gap-3"
          href="#home"
        >
          <span className="grid size-11 place-items-center bg-kader-navy text-xl font-bold text-white">
            ك
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-kader-navy">
              KADER
            </span>
            <span className="block text-[0.66rem] font-medium tracking-[0.12em] text-slate-500">
              LOGISTICS
            </span>
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => (
            <a
              className="text-sm font-medium text-slate-600 transition-colors hover:text-kader-navy"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="inline-flex min-h-11 items-center justify-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy transition-colors hover:bg-amber-400"
          href="#contact"
        >
          اطلب عرض سعر
        </a>
      </div>
      <nav
        aria-label="التنقل السريع"
        className="container-shell flex gap-6 overflow-x-auto border-t border-slate-100 py-3 md:hidden"
      >
        {navigationItems.map((item) => (
          <a
            className="shrink-0 text-xs font-medium text-slate-600"
            href={item.href}
            key={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
