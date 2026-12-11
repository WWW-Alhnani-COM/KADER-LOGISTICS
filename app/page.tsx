const serviceItems = [
  {
    title: "الشحن البحري",
    description: "خيارات شحن للبضائع عبر المسارات البحرية.",
    mark: "SEA",
  },
  {
    title: "الشحن الجوي",
    description: "حلول شحن جوي للشحنات التي تتطلب سرعة النقل.",
    mark: "AIR",
  },
  {
    title: "الشحن البري",
    description: "خدمات نقل بري للشحنات بين المدن والمناطق.",
    mark: "LAND",
  },
  {
    title: "الشحن المحلي",
    description: "خدمات نقل وتوصيل داخل نطاق التغطية المتاح.",
    mark: "LOCAL",
  },
  {
    title: "التخليص الجمركي",
    description: "دعم إجراءات التخليص وفق متطلبات الشحنة والوجهة.",
    mark: "CUSTOMS",
  },
  {
    title: "الحلول اللوجستية",
    description: "تنسيق الخدمات اللوجستية بحسب احتياج الأفراد والشركات.",
    mark: "SOLUTIONS",
  },
] as const;

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-kader-navy text-white"
        id="home"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-[42%] border-r border-white/10 md:block"
        />
        <div className="container-shell relative grid min-h-[37rem] items-center gap-12 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <div className="max-w-2xl">
            <p className="mb-7 inline-flex items-center gap-3 text-sm font-semibold text-kader-yellow">
              <span className="h-px w-9 bg-kader-yellow" />
              كادر للخدمات اللوجستية
            </p>
            <h1 className="max-w-[12ch] text-4xl font-bold leading-[1.35] tracking-tight sm:text-5xl lg:text-6xl">
              حركة بضائعك تبدأ من
              <span className="block text-kader-yellow">اختيار الطريق المناسب.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              خدمات شحن وحلول لوجستية للأفراد والشركات، مع خيارات متعددة لنقل
              الشحنات وتنسيق احتياجاتها.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex min-h-14 items-center bg-kader-yellow px-7 font-bold text-kader-navy transition-colors hover:bg-amber-400"
                href="#contact"
              >
                اطلب عرض سعر
              </a>
              <a
                className="inline-flex min-h-14 items-center border border-white/30 px-7 font-semibold text-white transition-colors hover:border-white"
                href="#services"
              >
                استكشف الخدمات
              </a>
            </div>
          </div>

          <div className="relative hidden min-h-[23rem] items-center justify-center md:flex">
            <div className="absolute left-8 top-8 h-56 w-56 border border-white/15" />
            <div className="absolute bottom-8 right-4 h-72 w-72 border border-kader-yellow/50" />
            <div className="relative z-10 flex aspect-square w-[min(100%,21rem)] flex-col justify-between border border-white/20 bg-kader-blue p-8 shadow-2xl">
              <span className="text-xs font-semibold tracking-[0.25em] text-kader-yellow">
                KADER / LOGISTICS
              </span>
              <div>
                <div className="mb-5 h-1 w-16 bg-kader-yellow" />
                <p className="text-3xl font-bold leading-relaxed">
                  من نقطة الانطلاق
                  <br />
                  إلى وجهة الشحنة
                </p>
              </div>
              <span className="text-sm text-slate-300">حلول نقل مترابطة</span>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-kader-yellow" />
      </section>

      <section className="py-24" id="services">
        <div className="container-shell">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-bold text-kader-blue">خدماتنا</p>
              <h2 className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">
                خيارات لوجستية تبدأ من احتياجك
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              مجموعة من خدمات الشحن والنقل والتخليص، صُممت لتغطي احتياجات الأفراد
              والأعمال. تفاصيل التغطية والتوفر تُحدد عند طلب الخدمة.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((service) => (
              <article
                className="group min-h-56 bg-white p-7 transition-colors hover:bg-kader-paper"
                key={service.mark}
              >
                <span className="text-[0.65rem] font-bold tracking-[0.2em] text-kader-blue">
                  {service.mark}
                </span>
                <h3 className="mt-9 text-xl font-bold text-kader-navy">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-kader-paper py-20" id="approach">
        <div className="container-shell grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold text-kader-blue">نهجنا</p>
            <h2 className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">
              لكل شحنة متطلباتها.
              <br />
              ولكل متطلب مساره.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600">
            نبدأ بفهم نوع الشحنة والوجهة والوقت المتوقع، ثم نساعدك على تحديد
            الخدمة اللوجستية الأنسب. تُعرض تفاصيل الخدمة والتكلفة بعد مراجعة
            المعلومات المتاحة عن طلبك.
          </p>
        </div>
      </section>

      <section className="bg-white py-20" id="contact">
        <div className="container-shell flex flex-col justify-between gap-8 border-y border-slate-200 py-12 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold text-kader-blue">ابدأ طلبك</p>
            <h2 className="text-3xl font-bold text-kader-navy">
              هل تحتاج إلى خدمة شحن؟
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              جهّز تفاصيل الشحنة والوجهة حتى نتمكن من دراسة احتياجك وتحديد
              المعلومات اللازمة لعرض السعر.
            </p>
          </div>
          <span className="inline-flex min-h-14 items-center border-2 border-kader-navy px-7 text-sm font-bold text-kader-navy">
            نموذج طلب عرض السعر قيد الإعداد
          </span>
        </div>
      </section>
    </>
  );
}
