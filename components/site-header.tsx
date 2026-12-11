import Link from "next/link";
import { mainNavigation } from "@/lib/site-data";

export function SiteHeader(): React.JSX.Element {
  return (
    <header className="relative z-20 border-b border-slate-200/80 bg-white">
      <div className="container-shell flex min-h-[5.25rem] items-center justify-between gap-5">
        <Link aria-label="كادر للخدمات اللوجستية - الرئيسية" className="flex shrink-0 items-center gap-3" href="/">
          <span className="grid size-11 place-items-center bg-kader-navy text-xl font-bold text-white">ك</span>
          <span className="leading-tight"><span className="block text-lg font-bold tracking-tight text-kader-navy">KADER</span><span className="block text-[0.66rem] font-medium tracking-[0.12em] text-slate-500">LOGISTICS</span></span>
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-5 xl:flex">
          {mainNavigation.map((item) => <Link className="whitespace-nowrap text-xs font-semibold text-slate-600 transition-colors hover:text-kader-navy" href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="inline-flex min-h-11 shrink-0 items-center justify-center bg-kader-yellow px-4 text-sm font-bold text-kader-navy transition-colors hover:bg-amber-400" href="/quote">اطلب عرض سعر</Link>
      </div>
      <nav aria-label="التنقل على الأجهزة الصغيرة" className="container-shell flex gap-6 overflow-x-auto border-t border-slate-100 py-3 xl:hidden">
        {mainNavigation.map((item) => <Link className="shrink-0 text-xs font-medium text-slate-600" href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
    </header>
  );
}
