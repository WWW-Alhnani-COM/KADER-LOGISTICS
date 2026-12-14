import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"حلول الشركات"), description:t(locale,"حلول شحن وتنسيق لوجستي للأعمال والمنشآت بحسب طبيعة النشاط والاحتياج.") }; }

export default async function BusinessPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 const items=[["الشحنات التجارية","توضيح نوع البضاعة والكميات والوجهات المطلوبة."],["الاحتياجات المتكررة","مراجعة نمط الشحن وتكراره ومتطلبات التنسيق."],["المستندات والإجراءات","تحديد الوثائق والمتطلبات المرتبطة بالشحنة."]];
 return <><PageIntro eyebrow={t(locale,"للشركات")} title={t(locale,"تنسيق لوجستي ينطلق من طبيعة أعمالك.")} description={t(locale,"تختلف احتياجات المنشآت بحسب نوع البضائع وتكرار الشحنات والوجهات. نبدأ بتحديد هذه المتطلبات قبل دراسة نطاق الخدمة.")} cargoGeometry/><section className="container-shell py-16"><div className="grid gap-0 border border-slate-200 md:grid-cols-3">{items.map(([title,description])=><article className="border-b border-slate-200 p-7 last:border-0 md:border-b-0 md:border-s md:last:border-s-0" key={title}><h2 className="text-lg font-bold text-kader-navy">{t(locale,title)}</h2><p className="mt-4 text-sm leading-7 text-slate-500">{t(locale,description)}</p></article>)}</div><div className="mt-12 flex flex-col justify-between gap-6 bg-kader-paper p-8 md:flex-row md:items-center"><div><h2 className="text-xl font-bold text-kader-navy">{t(locale,"ناقش احتياج منشأتك")}</h2><p className="mt-2 text-sm leading-7 text-slate-500">{t(locale,"جهّز وصف النشاط ونوع الشحنات والوجهات حتى تتم دراسة الطلب بصورة أوضح.")}</p></div><Link className="inline-flex min-h-12 items-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy" href="/quote">{t(locale,"طلب عرض سعر للشركات")}</Link></div></section></>;
}
