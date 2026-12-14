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
  { name: "الهيئة العامة للموانئ (موانئ)", description: "", image: "/sequence/mawani.png", alt: "شعار الهيئة العامة للموانئ" },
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
        initial={false}
        whileInView={reduceMotion ? undefined : { y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 max-w-2xl"
      >
        <h3 className="text-2xl font-bold leading-snug text-[#10243A] sm:text-3xl">{t(locale, title)}</h3>
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#536273] sm:text-base">{t(locale, description)}</p>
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
            className={item.image === "/sequence/mawani.png"
              ? "group col-span-full flex min-h-[210px] min-w-0 flex-col gap-4 overflow-hidden rounded-[22px] border border-[#d9e1e9] bg-white p-3 shadow-[0_12px_38px_rgba(16,36,58,0.07)] transition-shadow duration-300 hover:border-kader-yellow/70 hover:shadow-[0_20px_48px_rgba(16,36,58,0.12)] sm:min-h-[230px] sm:flex-row sm:items-center sm:gap-8 sm:rounded-[26px] sm:p-6 lg:gap-12 lg:p-8"
              : "group flex aspect-square min-h-[176px] min-w-0 flex-col overflow-hidden rounded-[20px] border border-slate-200/90 bg-white p-2.5 shadow-[0_8px_30px_rgba(16,36,58,0.045)] transition-shadow duration-300 hover:border-kader-yellow/60 hover:shadow-[0_18px_42px_rgba(16,36,58,0.10)] sm:min-h-0 sm:rounded-[24px] sm:p-3.5"}
          >
            <div className={item.image === "/sequence/mawani.png"
              ? "relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-slate-100 bg-white sm:h-44 sm:w-[38%] sm:rounded-[20px] lg:h-48"
              : "relative flex min-h-0 flex-[1.2] items-center justify-center overflow-hidden rounded-[15px] border border-slate-100 bg-white sm:rounded-[18px]"}>
              <Image
                src={item.image}
                alt={t(locale, item.alt)}
                fill
                sizes="(min-width: 1280px) 18vw, (min-width: 640px) 28vw, 44vw"
                className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:p-2.5"
              />
            </div>
            <div className={item.image === "/sequence/mawani.png"
              ? "flex min-w-0 flex-1 flex-col justify-center px-1 py-1 text-start sm:px-0"
              : "flex min-h-[82px] flex-[0.72] flex-col justify-center px-1 pt-2 text-start sm:min-h-[88px] sm:pt-3"}>
              <h4 className={item.image === "/sequence/mawani.png"
                ? "text-xl font-extrabold leading-tight text-kader-navy sm:text-2xl lg:text-3xl"
                : "line-clamp-2 text-[11px] font-bold leading-[1.45] text-kader-navy sm:text-sm sm:leading-5"}>
                {t(locale, item.name)}
              </h4>
              {item.description ? (
                <p className="mt-1 line-clamp-2 text-[9px] leading-[1.45] text-slate-500 sm:text-[11px] sm:leading-4">
                  {t(locale, item.description)}
                </p>
              ) : null}
              {item.image === "/sequence/mawani.png" ? (
                <span className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#f5b82e] to-[#183b5b] sm:mt-4 sm:w-20" aria-hidden="true" />
              ) : null}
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
      className="accreditations-section relative isolate overflow-hidden bg-[#F7F9FC] py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="accreditations-pattern pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="accreditations-pattern__art absolute inset-0 h-full w-full" viewBox="0 0 1440 980" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="accreditation-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F5B82E" stopOpacity=".32" />
              <stop offset=".55" stopColor="#D69B20" stopOpacity=".62" />
              <stop offset="1" stopColor="#F5B82E" stopOpacity=".14" />
            </linearGradient>
            <linearGradient id="accreditation-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#183B5B" stopOpacity=".16" />
              <stop offset="1" stopColor="#183B5B" stopOpacity=".34" />
            </linearGradient>
          </defs>
          <g className="accreditations-pattern__routes" stroke="url(#accreditation-gold)" strokeWidth="1.8" strokeDasharray="5 9">
            <path d="M-40 210C190 65 310 340 520 220S850 85 1030 220s270 70 460-65" />
            <path d="M-70 760C180 610 340 850 560 720s370-150 560-20 260 100 390-15" />
            <path d="M160 0C250 180 390 180 520 300s260 120 390 30 220-180 390-120" />
          </g>
          <g stroke="url(#accreditation-blue)" strokeWidth="1">
            <path d="M0 120H1440M0 860H1440" strokeDasharray="2 12" />
            <path d="M180 0V980M1260 0V980" strokeDasharray="2 12" />
            <rect x="82" y="290" width="220" height="290" rx="18" />
            <path d="M120 360H260M120 398H240M120 436H254M120 474H218" />
            <path d="M1120 340h190v190h-190z" rx="20" />
            <circle cx="1215" cy="435" r="58" />
            <circle cx="1215" cy="435" r="43" strokeDasharray="3 7" />
            <path d="m1189 435 18 18 36-40" stroke="#D69B20" strokeOpacity=".58" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g fill="#F5B82E">
            <circle className="accreditations-pattern__node" cx="520" cy="220" r="4" />
            <circle className="accreditations-pattern__node accreditations-pattern__node--delay" cx="910" cy="250" r="4" />
            <circle className="accreditations-pattern__node accreditations-pattern__node--delay-two" cx="560" cy="720" r="4" />
          </g>
          <g fill="#183B5B" fillOpacity=".22">
            <circle cx="82" cy="290" r="4" /><circle cx="302" cy="580" r="4" />
            <circle cx="1120" cy="340" r="4" /><circle cx="1310" cy="530" r="4" />
          </g>
        </svg>
        <div className="accreditations-pattern__veil absolute inset-0" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-20 size-72 rounded-full bg-kader-blue/[0.035] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-kader-yellow/[0.07] blur-3xl" />
      <div className="container-shell relative">
        <motion.header
          initial={false}
          whileInView={reduceMotion ? undefined : { y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-bold tracking-wide text-[#183B5B]">{t(locale, "الاعتمادات")}</p>
          <h2 id="accreditations-title" className="text-3xl font-bold leading-tight text-[#10243A] sm:text-4xl">
            {t(locale, "الجهات والمنصات ذات الصلة بأعمالنا")}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#536273] sm:text-base">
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
