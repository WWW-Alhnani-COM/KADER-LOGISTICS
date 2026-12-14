import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"خدمات الأفراد"), description:t(locale,"معلومات تساعد الأفراد على تجهيز طلب الشحن وتحديد تفاصيل الشحنة والوجهة.") }; }

export default async function IndividualsPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 const items=["وصف مختصر لمحتويات الشحنة.","الوزن والأبعاد التقريبية إن كانت متاحة.","مدينة أو نقطة الاستلام والوجهة المطلوبة.","الوقت المتوقع أو أي متطلبات خاصة."];
 return <><PageIntro individualsPattern eyebrow={t(locale,"للأفراد")} title={t(locale,"طلب شحن يبدأ بتفاصيل واضحة.")} description={t(locale,"سواء كانت لديك شحنة شخصية أو احتياج نقل محدد، تساعدك هذه الصفحة على تجهيز المعلومات الأساسية قبل طلب الخدمة.")}/><section className="container-shell grid gap-12 py-16 md:grid-cols-2"><div><h2 className="text-2xl font-bold text-kader-navy">{t(locale,"ما المعلومات التي تحتاج إلى تجهيزها؟")}</h2><ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">{items.map((item)=><li className="border-s-2 border-kader-yellow ps-4" key={item}>{t(locale,item)}</li>)}</ul></div><div className="bg-kader-paper p-8"><h2 className="text-xl font-bold text-kader-navy">{t(locale,"بعد تجهيز المعلومات")}</h2><p className="mt-4 text-sm leading-8 text-slate-600">{t(locale,"يمكنك إدخال التفاصيل في نموذج طلب عرض السعر. سيظل النموذج في وضع التجهيز إلى أن يتم إعداد قناة إرسال رسمية معتمدة.")}</p><Link className="mt-7 inline-flex min-h-12 items-center bg-kader-navy px-5 text-sm font-bold text-white" href="/quote">{t(locale,"تجهيز طلب الشحن")}</Link></div></section></>;
}