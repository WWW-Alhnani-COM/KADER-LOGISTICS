"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { t, type Locale } from "@/lib/messages";

interface AccreditationItem {
  name: string;
  description: string;
  image: string;
  alt: string;
}

const CUSTOMS_ITEMS: AccreditationItem[] = [
  { name: "هيئة الزكاة والضريبة والجمارك", description: "وسيط جمركي مسجّل", image: "/sequence/zatca.png", alt: "شعار هيئة الزكاة والضريبة والجمارك" },
  { name: "فسح", description: "الإقرارات الجمركية عبر منصة فسح", image: "/sequence/fasah.png", alt: "شعار منصة فسح" },
  { name: "سابر (ساسو)", description: "إدارة شهادات مطابقة المنتجات", image: "/sequence/saber-saso.png", alt: "شعار سابر وساسو" },
  { name: "الهيئة العامة للغذاء والدواء", description: "إدارة التسجيل وتصاريح الاستيراد", image: "/sequence/sfda.png", alt: "شعار الهيئة العامة للغذاء والدواء" },
  { name: "الهيئة العامة للموانئ (موانئ)", description: "الموانئ البحرية السعودية", image: "/sequence/mawani.png", alt: "شعار الهيئة العامة للموانئ" },
];

const LOGISTICS_ITEMS: AccreditationItem[] = [
  { name: "الهيئة العامة للطيران المدني", description: "هيئة الطيران المدني، للشحن الجوي", image: "/sequence/gaca.png", alt: "شعار الهيئة العامة للطيران المدني" },
  { name: "الهيئة العامة للنقل", description: "هيئة النقل البري، للشحن البري", image: "/sequence/tga.png", alt: "شعار الهيئة العامة للنقل" },
  { name: "الخطوط الحديدية السعودية", description: "شبكة السكك الحديدية والموانئ الجافة", image: "/sequence/sar.png", alt: "شعار الخطوط الحديدية السعودية" },
  { name: "برنامج تطوير الصناعة الوطنية والخدمات اللوجستية", description: "برنامج الرؤية للخدمات اللوجستية", image: "/sequence/nidlp.png", alt: "شعار برنامج تطوير الصناعة الوطنية والخدمات اللوجستية" },
];

function AccreditationGroup({
  title,
  items,
  locale,
  reduceMotion,
}: {
  title: string;
  items: AccreditationItem[];
  locale: Locale;
  reduceMotion: boolean;
}): React.JSX.Element {
  return (
    <div className="mt-12 first:mt-0">
      <div className="mb-6 flex items-center gap-4">
        <span aria-hidden="true" className="h-px w-9 bg-kader-yellow" />
        <h3 className="text-lg font-bold text-kader-navy sm:text-xl">{t(locale, title)}</h3>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
        {items.map((item, index) => (
          <motion.article
            key={item.image}
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -5 }}
            className="group flex aspect-square min-w-0 flex-col overflow-hidden rounded-[22px] border border-slate-200/90 bg-white p-3 shadow-[0_8px_30px_rgba(16,36,58,0.045)] transition-shadow duration-300 hover:border-kader-yellow/60 hover:shadow-[0_18px_42px_rgba(16,36,58,0.10)] sm:rounded-[26px] sm:p-4"
          >
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[16px] bg-slate-50/80 p-3 sm:rounded-[20px] sm:p-5">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(16,36,58,0.045),transparent_68%)]" />
              <Image
                src={item.image}
                alt={t(locale, item.alt)}
                fill
                sizes="(min-width: 1280px) 18vw, (min-width: 640px) 28vw, 44vw"
                className="relative z-10 !h-[72%] !w-[82%] !object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex min-h-[88px] flex-col justify-center px-1 pt-3 text-start sm:min-h-[104px] sm:pt-4">
              <h4 className="line-clamp-2 text-xs font-bold leading-5 text-kader-navy sm:text-sm sm:leading-6">
                {t(locale, item.name)}
              </h4>
              <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                {t(locale, item.description)}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export function AccreditationsSection({ locale = "en" }: { locale?: Locale }): React.JSX.Element {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="accreditations-title"
      className="relative overflow-hidden bg-[#F7F9FC] py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-20 size-72 rounded-full bg-kader-blue/[0.035] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-kader-yellow/[0.07] blur-3xl" />
      <div className="container-shell relative">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-bold tracking-wide text-kader-blue">{t(locale, "الاعتمادات")}</p>
          <h2 id="accreditations-title" className="text-3xl font-bold leading-tight text-kader-navy sm:text-4xl">
            {t(locale, "الجهات والمنصات ذات الصلة بأعمالنا")}
          </h2>
          <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
            {t(locale, "الجهات والمنصات التي تمرّ عبرها الأعمال الجمركية والشهادات والموانئ وخدمات النقل والخدمات اللوجستية.")}
          </p>
        </motion.header>

        <div className="mt-10 sm:mt-14">
          <AccreditationGroup title="الجمارك والشهادات والموانئ" items={CUSTOMS_ITEMS} locale={locale} reduceMotion={Boolean(reduceMotion)} />
          <AccreditationGroup title="النقل والخدمات اللوجستية" items={LOGISTICS_ITEMS} locale={locale} reduceMotion={Boolean(reduceMotion)} />
        </div>
      </div>
    </section>
  );
}
