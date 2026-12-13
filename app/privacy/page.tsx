import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"سياسة الخصوصية"), description:t(locale,"توضيح أولي لطبيعة البيانات المدخلة في نموذج طلب عرض السعر أثناء مرحلة التجهيز.") }; }

export default async function PrivacyPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 const sections=[["نموذج طلب عرض السعر","نموذج الطلب الموجود حاليًا يعمل في المتصفح لأغراض إدخال البيانات ومراجعتها فقط. لا يرسل النموذج المعلومات إلى خادم ولا يحفظها في قاعدة بيانات ضمن هذه المرحلة."],["قنوات التواصل","لم يتم تفعيل قناة رسمية لاستقبال الطلبات عبر البريد أو أي خدمة إرسال أخرى. لن يتم الادعاء باستلام طلب قبل وجود تكامل فعلي يؤكد ذلك."],["التحديثات","سيتم استكمال هذه السياسة وتحديد تفاصيل جمع البيانات واستخدامها والاحتفاظ بها وحقوق أصحابها قبل تشغيل استقبال الطلبات فعليًا."]];
 return <><PageIntro eyebrow={t(locale,"الخصوصية")} title={t(locale,"الوضوح في التعامل مع بياناتك.")} description={t(locale,"توضح هذه الصفحة الوضع الحالي لنموذج طلب عرض السعر، وسيتم تحديث السياسة عند تفعيل قنوات استقبال البيانات ومعالجتها.")}/><section className="container-shell max-w-4xl space-y-10 py-16 text-sm leading-8 text-slate-600">{sections.map(([title,body])=><section key={title}><h2 className="text-xl font-bold text-kader-navy">{t(locale,title)}</h2><p className="mt-4">{t(locale,body)}</p></section>)}<p className="border-s-4 border-kader-yellow bg-kader-paper p-5">{t(locale,"هذه صياغة أولية لحالة الموقع الحالية وليست بديلًا عن مراجعة قانونية للسياسة النهائية قبل الإطلاق.")}</p></section></>;
}