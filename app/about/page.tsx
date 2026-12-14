import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: t(locale, "من نحن"), description: t(locale, "تعرّف على نهج NAWQIL LOGISTICS في دراسة احتياجات الشحن والخدمات اللوجستية.") };
}

export default async function AboutPage(): Promise<React.JSX.Element> {
  const locale = await getLocale();
  const stages = [["فهم الطلب","تحديد نوع الشحنة والوجهة والاحتياج."],["مراجعة الخيارات","دراسة المسارات والخدمات الممكنة وفق المعلومات المتاحة."],["توضيح الخطوات","بيان المتطلبات والتفاصيل قبل اعتماد الخدمة."]];
  return <><PageIntro eyebrow={t(locale,"من نحن")} title={t(locale,"نبدأ بفهم احتياج الشحنة، ثم ندرس مسارها.")} description={t(locale,"نواقل الإمداد تقدم إطارًا للتعامل مع احتياجات الشحن والنقل والتنسيق اللوجستي للأفراد والشركات.")} aboutBlueprint />
    <section className="container-shell grid gap-12 py-20 md:grid-cols-[0.8fr_1.2fr]"><h2 className="text-2xl font-bold leading-relaxed text-kader-navy">{t(locale,"نهج واضح قبل اختيار الخدمة")}</h2><div className="space-y-6 text-base leading-8 text-slate-600"><p>{t(locale,"تختلف متطلبات الشحن باختلاف نوع البضاعة والوجهة والوقت والمستندات. لذلك تبدأ دراسة الطلب بجمع المعلومات الأساسية وفهم ما يحتاجه العميل.")}</p><p>{t(locale,"بعد مراجعة التفاصيل المتاحة، يتم توضيح خيارات الخدمة ومتطلباتها وما يمكن تأكيده بشأنها قبل اتخاذ الخطوة التالية.")}</p><p className="border-s-4 border-kader-yellow ps-5 font-semibold text-kader-navy">{t(locale,"لا نعرض أرقامًا أو وعودًا تشغيلية غير موثقة؛ تفاصيل كل طلب تُراجع بحسب حالته.")}</p></div></section>
    <section className="bg-kader-paper py-16"><div className="container-shell grid gap-8 sm:grid-cols-3">{stages.map(([title,description])=><article className="border-t-2 border-kader-yellow pt-5" key={title}><h3 className="text-lg font-bold text-kader-navy">{t(locale,title)}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{t(locale,description)}</p></article>)}</div></section></>;
}