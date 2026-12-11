import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { QuoteRequestForm } from "@/components/quote-request-form";

export const metadata: Metadata = { title: "طلب عرض سعر", description: "جهّز تفاصيل شحنتك وبيانات التواصل لمراجعة طلب عرض السعر." };

export default function QuotePage(): React.JSX.Element {
  return <><PageIntro eyebrow="طلب عرض سعر" title="أخبرنا عن شحنتك واحتياجك." description="أدخل المعلومات الأساسية على مراحل، ثم راجعها قبل اعتماد الطلب. النموذج حاليًا للمعاينة وتجهيز البيانات فقط." /><section className="container-shell grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_18rem]"><QuoteRequestForm /><aside className="h-fit bg-kader-paper p-6"><h2 className="text-lg font-bold text-kader-navy">قبل البدء</h2><ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600"><li>جهّز وصف الشحنة والوجهة.</li><li>أدخل معلومات تواصل صحيحة.</li><li>راجع البيانات قبل إنهاء المعاينة.</li></ul><p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500">لن يتم إرسال البيانات أو تخزينها على خادم قبل تفعيل قناة الإرسال الرسمية.</p></aside></section></>;
}