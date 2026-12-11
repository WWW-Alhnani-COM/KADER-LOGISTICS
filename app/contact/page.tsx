import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "تواصل معنا", description: "معلومات حول التواصل مع KADER LOGISTICS وطلب دراسة خدمة الشحن." };

export default function ContactPage(): React.JSX.Element {
  return <><PageIntro eyebrow="تواصل معنا" title="ابدأ بمشاركة تفاصيل احتياجك." description="نجهّز قنوات التواصل الرسمية لتمكين استقبال الاستفسارات والطلبات بصورة موثوقة." /><section className="container-shell grid gap-10 py-16 md:grid-cols-[1fr_0.8fr]"><div><h2 className="text-2xl font-bold text-kader-navy">قنوات التواصل</h2><p className="mt-5 max-w-xl text-sm leading-8 text-slate-600">لم تُدرج بيانات الهاتف أو البريد أو العنوان في الموقع حتى يتم تزويدنا بالبيانات الرسمية المعتمدة. لن نعرض معلومات اتصال افتراضية أو غير مؤكدة.</p><div className="mt-8 border-r-4 border-kader-yellow bg-kader-paper p-5 text-sm leading-7 text-slate-600">بيانات التواصل الرسمية قيد الإضافة.</div></div><aside className="bg-kader-navy p-8 text-white"><h2 className="text-xl font-bold">هل ترغب في طلب خدمة؟</h2><p className="mt-4 text-sm leading-7 text-slate-300">يمكنك تجهيز تفاصيل الشحنة في نموذج طلب عرض السعر. لن يتم إرسال البيانات حتى تفعيل قناة رسمية.</p><Link className="mt-7 inline-flex min-h-12 items-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy" href="/quote">الانتقال إلى نموذج الطلب</Link></aside></section></>;
}