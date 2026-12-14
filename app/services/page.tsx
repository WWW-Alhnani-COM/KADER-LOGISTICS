import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ServicesBentoGallery } from "@/components/services-bento-gallery";
import { services } from "@/lib/site-data";
import { getLocale, localizeService, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> { const locale=await getLocale(); return { title:t(locale,"الخدمات"), description:t(locale,"استكشف خدمات الشحن البحري والجوي والبري والمحلي والتخليص الجمركي والحلول اللوجستية.") }; }

export default async function ServicesPage(): Promise<React.JSX.Element> {
 const locale=await getLocale();
 return <><PageIntro eyebrow={t(locale,"خدماتنا")} title={t(locale,"الخدمة المناسبة تبدأ من تفاصيل الشحنة.")} description={t(locale,"استعرض مجالات الخدمة المتاحة، ثم اختر المسار الأقرب لاحتياجك. تعتمد إمكانية التنفيذ والتفاصيل على طبيعة الشحنة والوجهة والمتطلبات.")} servicesWorldMap/><ServicesBentoGallery services={services.map((service)=>localizeService(service,locale))} variant="all" locale={locale}/></>;
}