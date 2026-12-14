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
  description,
  items,
  locale,
  reduceMotion,
}: {
  title: string;
  description: string;
  items: AccreditationItem[];
  locale: Locale;
  reduceMotion: boolean;
}): React.JSX.Element {
  return (
    <div className="mt-12 first:mt-0">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 max-w-2xl"
      >
        <h3 className="text-2xl font-bold leading-snug text-kader-navy sm:text-3xl">{t(locale, title)}</h3>
        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">{t(locale, description)}</p>
      </motion.header>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 xl:gap-5">
        {items.map((item, index) => (
          <motion.article
            key={item.image}
            initial={reduceMotion ? false : { opacity: 1, y: 14, scale: 0.99 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.045, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -5 }}
            className="group flex aspect-square min-h-[176px] min-w-0 flex-col overflow-hidden rounded-[20px] border border-slate-200/90 bg-white p-2.5 shadow-[0_8px_30px_rgba(16,36,58,0.045)] transition-shadow duration-300 hover:border-kader-yellow/60 hover:shadow-[0_18px_42px_rgba(16,36,58,0.10)] sm:min-h-0 sm:rounded-[24px] sm:p-3.5"
          >
            <div className="relative flex min-h-0 flex-[1.2] items-center justify-center overflow-hidden rounded-[15px] border border-slate-100 bg-white sm:rounded-[18px]">
              <Image
                src={item.image}
                alt={t(locale, item.alt)}
                fill
                sizes="(min-width: 1280px) 18vw, (min-width: 640px) 28vw, 44vw"
                className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:p-2.5"
              />
            </div>
            <div className="flex min-h-[82px] flex-[0.72] flex-col justify-center px-1 pt-2 text-start sm:min-h-[88px] sm:pt-3">
              <h4 className="line-clamp-2 text-[11px] font-bold leading-[1.45] text-kader-navy sm:text-sm sm:leading-5">
                {t(locale, item.name)}
              </h4>
              <p className="mt-1 line-clamp-2 text-[9px] leading-[1.45] text-slate-500 sm:text-[11px] sm:leading-4">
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
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t(locale, "الجهات والمنصات التي تمرّ عبرها الأعمال الجمركية والشهادات والموانئ وخدمات النقل والخدمات اللوجستية.")}
          </p>
        </motion.header>

        <div className="mt-10 sm:mt-14">
          <AccreditationGroup title="الجمارك والشهادات والموانئ" description="تنسيق الإجراءات الجمركية وشهادات المطابقة ومتطلبات الموانئ عبر الجهات والمنصات ذات العلاقة." items={CUSTOMS_ITEMS} locale={locale} reduceMotion={Boolean(reduceMotion)} />
          <AccreditationGroup title="النقل والخدمات اللوجستية" description="الجهات التنظيمية والبنية التحتية المرتبطة بالنقل الجوي والبري والسككي والخدمات اللوجستية." items={LOGISTICS_ITEMS} locale={locale} reduceMotion={Boolean(reduceMotion)} />
        </div>
      </div>
    </section>
  );
}
