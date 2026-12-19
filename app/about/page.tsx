import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: t(locale, "من نحن"),
    description: t(locale, "تعرّف على نهج NAWQIL LOGISTICS في دراسة احتياجات الشحن والخدمات اللوجستية."),
  };
}

export default async function AboutPage(): Promise<React.JSX.Element> {
  const locale = await getLocale();
  const stages = [
    ["فهم الطلب", "تحديد نوع الشحنة والوجهة والاحتياج."],
    ["مراجعة الخيارات", "دراسة المسارات والخدمات الممكنة وفق المعلومات المتاحة."],
    ["توضيح الخطوات", "بيان المتطلبات والتفاصيل قبل اعتماد الخدمة."],
  ];

  const principles = [
    {
      number: "01",
      title: "رؤيتنا",
      description: "أن نكون خياراً موثوقاً في تنسيق وتقديم الحلول اللوجستية محلياً ودولياً.",
    },
    {
      number: "02",
      title: "رسالتنا",
      description: "تسهيل خدمات الشحن والنقل من خلال فهم احتياجات العملاء وتنسيق الحلول المناسبة لهم بكفاءة وشفافية.",
    },
  ];

  const values = [
    "الموثوقية والشفافية.",
    "المرونة في تقديم الحلول.",
    "الاهتمام باحتياجات العملاء.",
    "بناء علاقات مهنية مستدامة.",
  ];

  return (
    <>
      <PageIntro
        eyebrow={t(locale, "من نحن")}
        title={t(locale, "نبدأ بفهم احتياج الشحنة، ثم ندرس مسارها.")}
        description={t(locale, "نواقل الإمداد تقدم إطارًا للتعامل مع احتياجات الشحن والنقل والتنسيق اللوجستي للأفراد والشركات.")}
        aboutBlueprint
      />

      <section className="container-shell py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-kader-yellow/50 bg-kader-yellow/10 px-4 py-2 text-xs font-bold tracking-wide text-kader-navy sm:text-sm">
            {t(locale, "نهجنا في العمل")}
          </span>
          <h2 className="mt-5 text-2xl font-bold leading-relaxed text-kader-navy sm:text-3xl">
            {t(locale, "نهج واضح قبل اختيار الخدمة")}
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-kader-yellow" />
          <div className="mt-8 space-y-5 text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
            <p>
              {t(locale, "تختلف متطلبات الشحن باختلاف نوع البضاعة والوجهة والوقت والمستندات. لذلك تبدأ دراسة الطلب بجمع المعلومات الأساسية وفهم ما يحتاجه العميل.")}
            </p>
            <p>
              {t(locale, "بعد مراجعة التفاصيل المتاحة، يتم توضيح خيارات الخدمة ومتطلباتها وما يمكن تأكيده بشأنها قبل اتخاذ الخطوة التالية.")}
            </p>
          </div>
          <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-kader-yellow/40 bg-kader-paper px-5 py-5 text-center text-sm font-semibold leading-7 text-kader-navy shadow-sm sm:px-8 sm:text-base">
            {t(locale, "لا نعرض أرقامًا أو وعودًا تشغيلية غير موثقة؛ تفاصيل كل طلب تُراجع بحسب حالته.")}
          </p>
        </div>
      </section>

      <section className="bg-kader-paper/70 py-16 sm:py-20">
        <div className="container-shell">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <span className="text-sm font-bold tracking-wide text-kader-blue">
              {t(locale, "ما الذي نعمل من أجله")}
            </span>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed text-kader-navy sm:text-3xl">
              {t(locale, "رؤيتنا ورسالتنا وقيمنا")}
            </h2>
            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-kader-yellow" />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {principles.map((item) => (
              <article
                className="group flex h-full flex-col items-center rounded-3xl border border-slate-200/90 border-t-4 border-t-kader-yellow bg-white px-6 py-8 text-center shadow-[0_12px_35px_rgba(16,36,58,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(16,36,58,0.11)] sm:px-8 sm:py-10"
                key={item.number}
              >
                <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-kader-navy px-3 text-sm font-bold tracking-wider text-kader-yellow">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-bold leading-relaxed text-kader-navy sm:text-2xl">
                  {t(locale, item.title)}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-8 text-slate-600 sm:text-base sm:leading-9">
                  {t(locale, item.description)}
                </p>
              </article>
            ))}

            <article className="group flex h-full flex-col items-center rounded-3xl border border-slate-200/90 border-t-4 border-t-kader-blue bg-white px-6 py-8 text-center shadow-[0_12px_35px_rgba(16,36,58,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(16,36,58,0.11)] sm:col-span-2 sm:px-8 sm:py-10 xl:col-span-1">
              <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-kader-navy px-3 text-sm font-bold tracking-wider text-kader-yellow">
                03
              </span>
              <h3 className="mt-5 text-xl font-bold leading-relaxed text-kader-navy sm:text-2xl">
                {t(locale, "قيمنا")}
              </h3>
              <ul className="mt-5 flex w-full max-w-sm flex-col items-center gap-3 text-sm leading-7 text-slate-600 sm:text-base">
                {values.map((value) => (
                  <li className="flex w-full items-center justify-center gap-2 rounded-xl bg-kader-paper/80 px-3 py-2.5 text-center" key={value}>
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-kader-yellow" />
                    <span>{t(locale, value)}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-wide text-kader-blue">
              {t(locale, "كيف نعمل")}
            </span>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed text-kader-navy sm:text-3xl">
              {t(locale, "خطوات واضحة لدراسة طلبك")}
            </h2>
            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-kader-yellow" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {stages.map(([title, description], index) => (
              <article
                className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-kader-yellow/70 hover:shadow-[0_14px_32px_rgba(16,36,58,0.08)] sm:px-7 sm:py-8"
                key={title}
              >
                <span className="text-xs font-extrabold tracking-[0.2em] text-kader-yellow">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-relaxed text-kader-navy sm:text-xl">
                  {t(locale, title)}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                  {t(locale, description)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
