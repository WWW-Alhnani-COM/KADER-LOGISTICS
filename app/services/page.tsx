import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ServiceGrid } from "@/components/service-grid";

export const metadata: Metadata = { title: "الخدمات", description: "استكشف خدمات الشحن البحري والجوي والبري والمحلي والتخليص الجمركي والحلول اللوجستية." };

export default function ServicesPage(): React.JSX.Element {
  return <><PageIntro eyebrow="خدماتنا" title="الخدمة المناسبة تبدأ من تفاصيل الشحنة." description="استعرض مجالات الخدمة المتاحة، ثم اختر المسار الأقرب لاحتياجك. تعتمد إمكانية التنفيذ والتفاصيل على طبيعة الشحنة والوجهة والمتطلبات." /><section className="container-shell py-16"><ServiceGrid /></section></>;
}