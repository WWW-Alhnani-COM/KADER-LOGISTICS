import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
 const locale=await getLocale();
 return {title:t(locale,"تواصل معنا"),description:t(locale,"معلومات حول التواصل مع NAWQIL LOGISTICS وطلب دراسة خدمة الشحن.")};
}

export default async function ContactPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 return <><PageIntro eyebrow={t(locale,"تواصل معنا")} title={t(locale,"ابدأ بمشاركة تفاصيل احتياجك.")} description={t(locale,"تواصل مباشرة مع فريق نواقل الإمداد عبر القنوات الرسمية التالية.")}/>
 <section className="container-shell grid gap-10 py-16 md:grid-cols-[1fr_0.8fr]">
  <div><h2 className="text-2xl font-bold text-kader-navy">{t(locale,"قنوات التواصل")}</h2>
   <div className="mt-6 grid gap-4">
    <a className="flex items-center justify-between gap-4 border border-slate-200 p-5 transition-colors hover:border-kader-yellow" href="https://wa.me/966554605420"><span><span className="block text-xs text-slate-500">{t(locale,"واتساب")}</span><span dir="ltr" className="mt-1 block font-semibold text-kader-navy">+966 554 605 420</span></span><span aria-hidden="true">↗</span></a>
    <a className="flex items-center justify-between gap-4 border border-slate-200 p-5 transition-colors hover:border-kader-yellow" href="tel:+966562283211"><span><span className="block text-xs text-slate-500">{t(locale,"اتصل بنا")}</span><span dir="ltr" className="mt-1 block font-semibold text-kader-navy">+966 562 283 211</span></span><span aria-hidden="true">↗</span></a>
    <a className="flex items-center justify-between gap-4 border border-slate-200 p-5 transition-colors hover:border-kader-yellow" href="mailto:info@nwaqil.com"><span><span className="block text-xs text-slate-500">{t(locale,"البريد الإلكتروني")}</span><span dir="ltr" className="mt-1 block font-semibold text-kader-navy">info@nwaqil.com</span></span><span aria-hidden="true">↗</span></a>
   </div>
  </div>
  <aside className="bg-kader-navy p-8 text-white"><h2 className="text-xl font-bold">{t(locale,"هل ترغب في طلب خدمة؟")}</h2><p className="mt-4 text-sm leading-7 text-slate-300">{t(locale,"يمكنك تجهيز تفاصيل الشحنة في نموذج طلب عرض السعر. النموذج لا يرسل البيانات تلقائيًا حتى تفعيل قناة الإرسال الرسمية.")}</p><Link className="mt-7 inline-flex min-h-12 items-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy" href="/quote">{t(locale,"الانتقال إلى نموذج الطلب")}</Link></aside>
 </section></>;
}
