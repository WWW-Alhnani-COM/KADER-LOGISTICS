import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: t(locale, "تتبع الشحنة"),
    description: t(locale, "صفحة تتبع الشحنات في NAWQIL LOGISTICS قيد التجهيز لحين ربط مزود تتبع معتمد."),
  };
}

export default async function TrackingPage(): Promise<React.JSX.Element> {
  const locale = await getLocale();

  return (
    <>
      <PageIntro
        eyebrow={t(locale, "تتبع الشحنة")}
        title={t(locale, "تابع حالة شحنتك من مكان واحد.")}
        description={t(locale, "نعمل على تجهيز خدمة التتبع وربطها بمصدر بيانات تشغيلي موثوق.")}
        logisticsMotion
        cargoGeometry
      />
      <section className="container-shell py-20">
        <div className="mx-auto max-w-2xl border border-slate-200 p-8 sm:p-12">
          <span className="inline-flex bg-kader-paper px-3 py-1 text-xs font-bold text-kader-blue">
            {t(locale, "الخدمة قيد التجهيز")}
          </span>
          <h2 className="mt-6 text-2xl font-bold text-kader-navy">
            {t(locale, "التتبع غير متاح حاليًا")}
          </h2>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            {t(locale, "لم يتم ربط الصفحة بعد بنظام تتبع تشغيلي. لذلك لن نعرض نتائج أو حالات شحنات غير متصلة بمصدر حقيقي.")}
          </p>
          <div className="mt-8 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-500">
            {t(locale, "عند توفر خدمة التتبع، ستتمكن من إدخال رقم الشحنة والتحقق من آخر حالة مسجلة من المصدر المعتمد.")}
          </div>
        </div>
      </section>
    </>
  );
}