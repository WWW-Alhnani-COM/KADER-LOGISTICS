import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "خدمات الأفراد", description: "معلومات تساعد الأفراد على تجهيز طلب الشحن وتحديد تفاصيل الشحنة والوجهة." };

export default function IndividualsPage(): React.JSX.Element {
  return <><PageIntro eyebrow="للأفراد" title="طلب شحن يبدأ بتفاصيل واضحة." description="سواء كانت لديك شحنة شخصية أو احتياج نقل محدد، تساعدك هذه الصفحة على تجهيز المعلومات الأساسية قبل طلب الخدمة." /><section className="container-shell grid gap-12 py-16 md:grid-cols-2"><div><h2 className="text-2xl font-bold text-kader-navy">ما المعلومات التي تحتاج إلى تجهيزها؟</h2><ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">{["وصف مختصر لمحتويات الشحنة.","الوزن والأبعاد التقريبية إن كانت متاحة.","مدينة أو نقطة الاستلام والوجهة المطلوبة.","الوقت المتوقع أو أي متطلبات خاصة."].map((item)=><li className="border-r-2 border-kader-yellow pr-4" key={item}>{item}</li>)}</ul></div><div className="bg-kader-paper p-8"><h2 className="text-xl font-bold text-kader-navy">بعد تجهيز المعلومات</h2><p className="mt-4 text-sm leading-8 text-slate-600">يمكنك إدخال التفاصيل في نموذج طلب عرض السعر. سيظل النموذج في وضع التجهيز إلى أن يتم إعداد قناة إرسال رسمية معتمدة.</p><Link className="mt-7 inline-flex min-h-12 items-center bg-kader-navy px-5 text-sm font-bold text-white" href="/quote">تجهيز طلب الشحن</Link></div></section></>;
}