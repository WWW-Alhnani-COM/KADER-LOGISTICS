import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

const questions = [
 ["كيف أطلب عرض سعر؟","انتقل إلى صفحة طلب عرض سعر، وأدخل نوع الخدمة ووصف الشحنة وموقعي الانطلاق والوصول وبيانات التواصل. النموذج حاليًا في وضع المعاينة حتى إعداد الإرسال الرسمي."],
 ["ما المعلومات المطلوبة لتقييم الشحنة؟","يفيد توفير وصف البضاعة والوزن والأبعاد إن توفرت، ونقطة الاستلام والوجهة والوقت المطلوب وأي متطلبات خاصة."],
 ["هل يمكنني اختيار نوع الشحن؟","يمكنك تحديد الخدمة التي ترغب في الاستفسار عنها. تتم مراجعة ملاءمتها وإمكانية تنفيذها بحسب تفاصيل الشحنة والوجهة."],
 ["هل خدمة تتبع الشحنات متاحة؟","صفحة التتبع قيد التجهيز ولم يتم ربطها بعد بمزود بيانات تشغيلي، لذلك لا تعرض حالات شحنات حقيقية حاليًا."],
 ["هل تختلف الإجراءات بحسب نوع البضاعة؟","نعم، قد تختلف المتطلبات والمستندات بحسب طبيعة البضاعة والوجهة والأنظمة ذات العلاقة. يجب مراجعة المتطلبات الخاصة بكل شحنة."],
 ["هل يمكن للشركات طلب خدمات متكررة؟","يمكن للشركات توضيح طبيعة نشاطها وتكرار الشحنات والوجهات المطلوبة ضمن تفاصيل الطلب، لتتم دراسة الاحتياج."],
] as const;

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"الأسئلة الشائعة"), description:t(locale,"إجابات أولية عن طلب خدمات الشحن وتجهيز معلومات الشحنة.") }; }

export default async function FAQPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 return <><PageIntro eyebrow={t(locale,"مركز المساعدة")} title={t(locale,"إجابات تساعدك على تجهيز طلبك.")} description={t(locale,"معلومات عامة حول طلب خدمات الشحن وتجهيز بيانات الشحنة. قد تختلف المتطلبات الفعلية بحسب الحالة والوجهة.")} helpCenterPattern /><section className="container-shell max-w-4xl py-16">{questions.map(([question,answer])=><details className="group border-b border-slate-200 py-6 first:border-t" key={question}><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-bold text-kader-navy"><span>{t(locale,question)}</span><span aria-hidden="true" className="text-xl text-kader-blue transition-transform group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-8 text-slate-600">{t(locale,answer)}</p></details>)}</section></>;
}