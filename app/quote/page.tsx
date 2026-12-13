import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"طلب عرض سعر"), description:t(locale,"جهّز تفاصيل شحنتك وبيانات التواصل لمراجعة طلب عرض السعر.") }; }

export default async function QuotePage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 return <><PageIntro eyebrow={t(locale,"طلب عرض سعر")} title={t(locale,"أخبرنا عن شحنتك واحتياجك.")} description={t(locale,"أدخل المعلومات الأساسية على مراحل، ثم راجعها قبل اعتماد الطلب. النموذج حاليًا للمعاينة وتجهيز البيانات فقط.")}/><section className="container-shell grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_18rem]"><QuoteRequestForm locale={locale}/><aside className="h-fit bg-kader-paper p-6"><h2 className="text-lg font-bold text-kader-navy">{t(locale,"قبل البدء")}</h2><ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600"><li>{t(locale,"جهّز وصف الشحنة والوجهة.")}</li><li>{t(locale,"أدخل معلومات تواصل صحيحة.")}</li><li>{t(locale,"راجع البيانات قبل إنهاء المعاينة.")}</li></ul><p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500">{t(locale,"لن يتم إرسال البيانات أو تخزينها على خادم قبل تفعيل قناة الإرسال الرسمية.")}</p></aside></section></>;
}