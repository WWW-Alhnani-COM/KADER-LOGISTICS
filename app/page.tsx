import Image from "next/image";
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
  <section className="container-shell py-16 sm:py-20 lg:py-24">
   <div className="shipment-request-card relative isolate overflow-hidden rounded-[1.75rem] border border-[#294663] bg-[#10243a] px-6 py-9 text-white shadow-[0_24px_70px_rgba(16,36,58,0.18)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[url('/sequence/shipment-request-blueprint.svg')] bg-cover bg-center opacity-80"/>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_15%,rgba(245,184,46,0.18),transparent_38%),linear-gradient(105deg,rgba(10,27,45,0.94),rgba(16,36,58,0.78)_55%,rgba(24,59,91,0.88))]"/>
    <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
     <div className="max-w-2xl">
      <div className="mb-6 inline-flex max-w-full items-center gap-3 sm:gap-4">
       <Image
        src="/sequence/Logo.png"
        alt={t(locale,"شعار نواقل الإمداد")}
        width={64}
        height={64}
        className="size-12 shrink-0 object-contain sm:size-16"
       />
       <div className="min-w-0 border-s-2 border-[#f5b82e]/70 ps-3 sm:ps-4">
        <p className="text-lg font-extrabold leading-tight tracking-normal text-white sm:text-xl">{t(locale,"نواقل الإمداد")}</p>
        <p dir="ltr" className="mt-1 text-[0.62rem] font-semibold tracking-[0.2em] text-[#f5c65e] sm:text-xs">NAWQIL LOGISTICS</p>
       </div>
      </div>
      <h2 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">{t(locale,"هل لديك شحنة تحتاج إلى ترتيب؟")}</h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">{t(locale,"أدخل تفاصيل الشحنة والوجهة في نموذج طلب عرض السعر. الإرسال الإلكتروني سيُفعّل بعد إعداد قناة التواصل الرسمية.")}</p>
     </div>
     <div className="flex shrink-0 flex-col gap-3 md:items-start">
      <Link className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-xl border border-[#ffd36a]/70 bg-[#f5b82e] px-7 text-sm font-bold text-[#10243a] shadow-[0_10px_28px_rgba(245,184,46,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffd36a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd36a] sm:w-auto" href="/quote">
       {t(locale,"الانتقال إلى الطلب")}
       <span aria-hidden="true" className="text-lg transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">↗</span>
      </Link>
      <span className="text-xs leading-6 text-slate-400">{locale==="ar"?"نراجع تفاصيل الشحنة قبل تأكيد الخطوات التالية.":"Shipment details are reviewed before next steps are confirmed."}</span>
     </div>
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute bottom-0 end-0 h-px w-2/3 bg-gradient-to-l from-[#f5b82e]/70 via-[#f5b82e]/20 to-transparent"/>
   </div>
  </section>
 </>;
}
