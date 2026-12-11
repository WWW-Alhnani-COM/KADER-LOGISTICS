import Link from "next/link";
import { HeroSequenceCanvas } from "@/components/HeroSequenceCanvas";
import { ServiceGrid } from "@/components/service-grid";

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSequenceCanvas dir="rtl" locale="ar" />

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-bold text-kader-blue">خدماتنا</p>
              <h2 className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">
                مسارات متعددة لاحتياجات مختلفة
              </h2>
            </div>
            <Link
              className="w-fit border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy"
              href="/services"
            >
              عرض جميع الخدمات
            </Link>
          </div>
          <ServiceGrid compact />
        </div>
      </section>

      <section className="bg-kader-paper py-20">
        <div className="container-shell grid gap-10 md:grid-cols-2">
          <article className="border-r-4 border-kader-yellow bg-white p-8 sm:p-10">
            <p className="text-sm font-bold text-kader-blue">للأفراد</p>
            <h2 className="mt-4 text-2xl font-bold text-kader-navy">
              شحنة شخصية أو احتياج خاص؟
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              ابدأ بتحديد نوع الشحنة والوجهة، وسنراجع المعلومات اللازمة لدراسة الخدمة.
            </p>
            <Link
              className="mt-7 inline-block border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy"
              href="/individuals"
            >
              خدمات الأفراد
            </Link>
          </article>

          <article className="border-r-4 border-kader-blue bg-white p-8 sm:p-10">
            <p className="text-sm font-bold text-kader-blue">للشركات</p>
            <h2 className="mt-4 text-2xl font-bold text-kader-navy">
              احتياجات نقل مرتبطة بأعمالك
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              اعرض طبيعة نشاطك واحتياجات الشحن لنتمكن من دراسة الخيارات اللوجستية المناسبة.
            </p>
            <Link
              className="mt-7 inline-block border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy"
              href="/business"
            >
              حلول الشركات
            </Link>
          </article>
        </div>
      </section>

      <section className="py-20">
        <div className="container-shell flex flex-col justify-between gap-8 border-y border-slate-200 py-12 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold text-kader-blue">ابدأ طلبك</p>
            <h2 className="text-3xl font-bold text-kader-navy">
              هل لديك شحنة تحتاج إلى ترتيب؟
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              أدخل تفاصيل الشحنة والوجهة في نموذج طلب عرض السعر. الإرسال الإلكتروني سيُفعّل بعد إعداد قناة التواصل الرسمية.
            </p>
          </div>
          <Link
            className="inline-flex min-h-14 items-center bg-kader-navy px-7 text-sm font-bold text-white transition-colors hover:bg-kader-blue"
            href="/quote"
          >
            الانتقال إلى الطلب
          </Link>
        </div>
      </section>
    </>
  );
}
