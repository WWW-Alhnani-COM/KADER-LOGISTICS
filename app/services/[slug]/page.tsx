import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/lib/site-data";
import { getLocale, localizeService, t } from "@/lib/i18n";

interface ServicePageProps { params: Promise<{ slug: string }> }
export function generateStaticParams(): Array<{ slug: string }> { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
 const { slug }=await params; const locale=await getLocale(); const service=services.find((item)=>item.slug===slug);
 if(!service) return {title:t(locale,"الخدمة غير موجودة")};
 const localized=localizeService(service,locale); return {title:localized.title,description:localized.shortDescription};
}

export default async function ServiceDetailPage({params}:ServicePageProps):Promise<React.JSX.Element>{
 const {slug}=await params; const locale=await getLocale(); const original=services.find((item)=>item.slug===slug); if(!original) notFound();
 const service=localizeService(original,locale);
 return <><PageIntro eyebrow={t(locale,"تفاصيل الخدمة")} title={service.title} description={service.shortDescription}/><section className="container-shell grid gap-12 py-16 md:grid-cols-[1.15fr_0.85fr]"><div><h2 className="text-2xl font-bold text-kader-navy">{t(locale,"عن الخدمة")}</h2><p className="mt-5 text-base leading-8 text-slate-600">{service.description}</p><h2 className="mt-12 text-2xl font-bold text-kader-navy">{t(locale,"كيف ندرس طلبك؟")}</h2><ol className="mt-6 space-y-5">{service.process.map((step,index)=><li className="flex gap-4" key={step}><span className="grid size-9 shrink-0 place-items-center bg-kader-paper text-sm font-bold text-kader-navy">{index+1}</span><p className="pt-1 text-sm leading-7 text-slate-600">{step}</p></li>)}</ol></div><aside className="h-fit bg-kader-paper p-8"><h2 className="text-xl font-bold text-kader-navy">{t(locale,"قد تناسب هذه الخدمة")}</h2><ul className="mt-5 space-y-3">{service.suitableFor.map((item)=><li className="border-b border-slate-200 pb-3 text-sm leading-6 text-slate-600" key={item}>{item}</li>)}</ul><Link className="mt-8 inline-flex min-h-12 items-center bg-kader-yellow px-5 text-sm font-bold text-kader-navy" href="/quote">{t(locale,"اطلب دراسة شحنتك")}</Link></aside></section></>;
}