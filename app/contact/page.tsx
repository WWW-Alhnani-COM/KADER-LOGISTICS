import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"تواصل معنا"), description:t(locale,"معلومات حول التواصل مع NAWQIL LOGISTICS وطلب دراسة خدمة الشحن.") }; }

export default async function ContactPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 return <><PageIntro eyebrow={t(locale,"تواصل معنا")} title={t(locale,"ابدأ بمشاركة تفاصيل احتياجك.")} description={t(locale,"نجهّز قنوات التواصل الرسمية لتمكين استقبال الاستفسارات والطلبات بصورة موثوقة.")}/><section className="container-shell grid gap-10 py-16 md:grid-cols-[1fr_0.8fr]"><div><h2 className="text-2xl font-bold text-kader-navy">{t(locale,"قنوات التواصل")}</h2><p className="mt-5 max-w-xl text-sm leading-8 text-slate-600">{t(locale,"لم تُدرج بيانات الهاتف أو البريد أو العنوان في الموقع حتى يتم تزويدنا بالبيانات الرسمية المعتمدة. لن نعرض معلومات اتصال افتراضية أو غير مؤكدة.")}</p><div className="mt-8 border-s-4 border-kader-yellow bg-kader-paper p-5 text-sm leading-7 text-slate-600">{t(locale,"بيانات التواصل الرسمية قيد الإضافة.")}</div></div><aside className="bg-kader-navy p-8 text-white"><h2 className="text-xl font-bold">{t(locale,"هل ترغب في طلب خدمة؟")}</h2><p className="mt-4 text-sm leading-7 text-slate-300">{t(locale,"يمكنك تجهيز تفاصيل الشحنة في نموذج طلب عرض السعر. لن يتم إرسال البيانات حتى تفعيل قناة رسمية.")}</p><Link className="mt-7 inline-flex min-h-12 items-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy" href="/quote">{t(locale,"الانتقال إلى نموذج الطلب")}</Link></aside></section></>;
}