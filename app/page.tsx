import Link from "next/link";
import { ServiceGrid } from "@/components/service-grid";

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-kader-navy text-white">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[42%] border-r border-white/10 md:block" />
        <div className="container-shell relative grid min-h-[38rem] items-center gap-12 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <div className="max-w-2xl">
            <p className="mb-7 inline-flex items-center gap-3 text-sm font-semibold text-kader-yellow"><span className="h-px w-9 bg-kader-yellow" />كادر للخدمات اللوجستية</p>
            <h1 className="max-w-[13ch] text-4xl font-bold leading-[1.4] tracking-tight sm:text-5xl lg:text-6xl">نختار معك مسار الشحنة من البداية إلى الوجهة.</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">خدمات شحن وحلول لوجستية للأفراد والشركات، تبدأ بفهم طبيعة الشحنة ومتطلباتها والوجهة المقصودة.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link className="inline-flex min-h-14 items-center bg-kader-yellow px-7 font-bold text-kader-navy transition-colors hover:bg-amber-400" href="/quote">ابدأ طلب عرض سعر</Link>
              <Link className="inline-flex min-h-14 items-center border border-white/30 px-7 font-semibold text-white transition-colors hover:border-white" href="/services">تعرّف على الخدمات</Link>
            </div>
          </div>
          <div className="relative hidden min-h-[23rem] items-center justify-center md:flex">
            <div className="absolute left-8 top-8 h-56 w-56 border border-white/15" />
            <div className="absolute bottom-8 right-4 h-72 w-72 border border-kader-yellow/50" />
            <div className="relative z-10 flex aspect-square w-[min(100%,21rem)] flex-col justify-between border border-white/20 bg-kader-blue p-8 shadow-2xl">
              <span className="text-xs font-semibold tracking-[0.25em] text-kader-yellow">KADER / LOGISTICS</span>
              <div><div className="mb-5 h-1 w-16 bg-kader-yellow" /><p className="text-3xl font-bold leading-relaxed">من نقطة الانطلاق<br />إلى وجهة الشحنة</p></div>
              <span className="text-sm text-slate-300">حلول نقل مترابطة</span>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-kader-yellow" />
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="max-w-xl"><p className="mb-3 text-sm font-bold text-kader-blue">خدماتنا</p><h2 className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">مسارات متعددة لاحتياجات مختلفة</h2></div><Link className="w-fit border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy" href="/services">عرض جميع الخدمات</Link></div>
          <ServiceGrid compact />
        </div>
      </section>
      <section className="bg-kader-paper py-20">
        <div className="container-shell grid gap-10 md:grid-cols-2">
          <article className="border-r-4 border-kader-yellow bg-white p-8 sm:p-10"><p className="text-sm font-bold text-kader-blue">للأفراد</p><h2 className="mt-4 text-2xl font-bold text-kader-navy">شحنة شخصية أو احتياج خاص؟</h2><p className="mt-4 text-sm leading-7 text-slate-500">ابدأ بتحديد نوع الشحنة والوجهة، وسنراجع المعلومات اللازمة لدراسة الخدمة.</p><Link className="mt-7 inline-block border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy" href="/individuals">خدمات الأفراد</Link></article>
          <article className="border-r-4 border-kader-blue bg-white p-8 sm:p-10"><p className="text-sm font-bold text-kader-blue">للشركات</p><h2 className="mt-4 text-2xl font-bold text-kader-navy">احتياجات نقل مرتبطة بأعمالك</h2><p className="mt-4 text-sm leading-7 text-slate-500">اعرض طبيعة نشاطك واحتياجات الشحن لنتمكن من دراسة الخيارات اللوجستية المناسبة.</p><Link className="mt-7 inline-block border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy" href="/business">حلول الشركات</Link></article>
        </div>
      </section>
      <section className="py-20"><div className="container-shell flex flex-col justify-between gap-8 border-y border-slate-200 py-12 md:flex-row md:items-center"><div><p className="mb-3 text-sm font-bold text-kader-blue">ابدأ طلبك</p><h2 className="text-3xl font-bold text-kader-navy">هل لديك شحنة تحتاج إلى ترتيب؟</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">أدخل تفاصيل الشحنة والوجهة في نموذج طلب عرض السعر. الإرسال الإلكتروني سيُفعّل بعد إعداد قناة التواصل الرسمية.</p></div><Link className="inline-flex min-h-14 items-center bg-kader-navy px-7 text-sm font-bold text-white transition-colors hover:bg-kader-blue" href="/quote">الانتقال إلى الطلب</Link></div></section>
    </>
  );
}
