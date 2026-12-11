import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "تتبع الشحنة", description: "صفحة تتبع الشحنات في KADER LOGISTICS قيد التجهيز لحين ربط مزود تتبع معتمد." };

export default function TrackingPage(): React.JSX.Element {
  return <><PageIntro eyebrow="تتبع الشحنة" title="تابع حالة شحنتك من مكان واحد." description="نعمل على تجهيز خدمة التتبع وربطها بمصدر بيانات تشغيلي موثوق." /><section className="container-shell py-20"><div className="mx-auto max-w-2xl border border-slate-200 p-8 sm:p-12"><span className="inline-flex bg-kader-paper px-3 py-1 text-xs font-bold text-kader-blue">الخدمة قيد التجهيز</span><h2 className="mt-6 text-2xl font-bold text-kader-navy">التتبع غير متاح حاليًا</h2><p className="mt-4 text-sm leading-8 text-slate-600">لم يتم ربط الصفحة بعد بنظام تتبع تشغيلي. لذلك لن نعرض نتائج أو حالات شحنات غير متصلة بمصدر حقيقي.</p><div className="mt-8 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-500">عند توفر خدمة التتبع، ستتمكن من إدخال رقم الشحنة والتحقق من آخر حالة مسجلة من المصدر المعتمد.</div></div></section></>;
}