import Link from "next/link";
import { HeroSequenceCanvas } from "@/components/HeroSequenceCanvas";
import { ServicesBentoGallery } from "@/components/services-bento-gallery";
import { AudienceCardDeal } from "@/components/audience-card-deal";
import { AccreditationsSection } from "@/components/accreditations-section";
import { services } from "@/lib/site-data";
import { getLocale, localizeService, t } from "@/lib/i18n";

export default async function HomePage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 const dir=locale==="ar"?"rtl":"ltr";
 return <>
  <HeroSequenceCanvas dir={dir} locale={locale}/>
  <ServicesBentoGallery services={services.slice(0,3).map((service)=>localizeService(service,locale))} variant="home" locale={locale}/>
  <AudienceCardDeal locale={locale}/>
  <AccreditationsSection locale={locale}/>
  <section className="py-20"><div className="container-shell flex flex-col justify-between gap-8 border-y border-slate-200 py-12 md:flex-row md:items-center"><div><p className="mb-3 text-sm font-bold text-kader-blue">{t(locale,"ابدأ طلبك")}</p><h2 className="text-3xl font-bold text-kader-navy">{t(locale,"هل لديك شحنة تحتاج إلى ترتيب؟")}</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">{t(locale,"أدخل تفاصيل الشحنة والوجهة في نموذج طلب عرض السعر. الإرسال الإلكتروني سيُفعّل بعد إعداد قناة التواصل الرسمية.")}</p></div><Link className="inline-flex min-h-14 items-center bg-kader-navy px-7 text-sm font-bold text-white transition-colors hover:bg-kader-blue" href="/quote">{t(locale,"الانتقال إلى الطلب")}</Link></div></section>
 </>;
}
