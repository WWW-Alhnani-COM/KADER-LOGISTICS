"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { ServiceItem } from "@/lib/site-data";
import { SERVICE_IMAGES } from "@/lib/service-images";
import { ServicesWorldMap } from "@/components/services-world-map";
import { t, type Locale } from "@/lib/messages";

interface ServicesBentoGalleryProps {
  services: readonly ServiceItem[];
  variant?: "home" | "all";
  locale?: Locale;
}

interface BentoServiceCardProps {
  service: ServiceItem;
  index: number;
  progress: MotionValue<number>;
  compact: boolean;
  isMobileViewport: boolean;
  locale: Locale;
}

function ServiceModeIcon({ slug }: { slug: string }): React.JSX.Element {
  const common = { className: "size-7", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (slug === "sea-freight") return <svg {...common}><path d="M3 15.5 5.5 17a4 4 0 0 0 4.5 0 4 4 0 0 1 4.5 0 4 4 0 0 0 4.5 0l1.5-1.5-2-7H5l-2 7Z"/><path d="M8 8.5V4h8v4.5M12 4V2M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/></svg>;
  if (slug === "air-freight") return <svg {...common}><path d="m21 3-7.2 18-3.6-7.2L3 10.2 21 3Z"/><path d="m10.2 13.8 4.5-4.5"/></svg>;
  if (slug === "land-freight") return <svg {...common}><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>;
  return <svg {...common}><path d="M3 7h18M5 7l1 13h12l1-13M9 7V4h6v3M9 12h6"/></svg>;
}

function BentoServiceCard({ service, index, progress, compact, isMobileViewport, locale }: BentoServiceCardProps): React.JSX.Element {
  const reduceMotion = useReducedMotion();
  const offset = index % 2 === 0 ? 64 : -64;
  const y = useTransform(progress, [0, 0.45, 1], [offset, offset * 0.35, 0]);
  const scale = useTransform(progress, [0, 0.55, 1], [0.91, 0.97, 1]);
  const image = SERVICE_IMAGES[service.slug] ?? SERVICE_IMAGES["logistics-solutions"];

  const layoutClass = compact
    ? "lg:col-span-1 lg:row-span-1"
    : "";

  return (
    <motion.article
      initial={false}
      whileInView={compact || reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      whileHover={compact || reduceMotion ? undefined : { y: -7 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: compact ? 0 : (index % 3) * 0.07 }}
      className={`global-network-card group relative isolate ${compact ? "min-h-[30rem] lg:min-h-0" : "min-h-[23rem] sm:min-h-[25rem] lg:min-h-[27rem]"} overflow-hidden rounded-[1.5rem] bg-kader-navy shadow-[0_14px_38px_rgba(16,36,58,0.12)] transition-shadow duration-500 hover:shadow-[0_24px_55px_rgba(16,36,58,0.2)] ${layoutClass}`}
      style={{
        y: compact && !reduceMotion && !isMobileViewport ? y : 0,
        scale: compact && !reduceMotion && !isMobileViewport ? scale : 1,
      }}
    >
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        draggable={false}
        fill
        sizes={compact
          ? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
        unoptimized
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081827] via-[#10243a]/65 to-[#10243a]/10 transition-opacity duration-500 group-hover:opacity-95" />
      <div className="absolute inset-x-0 top-0 h-1 bg-kader-yellow opacity-90" />
      <div className="absolute right-6 top-7 grid size-14 place-items-center rounded-2xl border border-white/20 bg-kader-navy/55 text-kader-yellow shadow-lg backdrop-blur-md sm:right-8 sm:top-8" aria-hidden="true"><ServiceModeIcon slug={service.slug} /></div>
      <div className={`flex h-full ${compact ? "min-h-[30rem] p-6 sm:p-8" : "min-h-[23rem] sm:min-h-[25rem] lg:min-h-[27rem] p-6 sm:p-7 lg:p-8"} flex-col justify-end text-white`}>
        <span className="mb-4 block h-1 w-12 rounded-full bg-kader-yellow transition-all duration-500 group-hover:w-20" />
        <h3 className={`max-w-xl font-bold leading-snug ${compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"}`}>{service.title}</h3>
        <p className={`mt-2 max-w-lg text-sm leading-7 text-white/85 ${compact ? "line-clamp-2 text-xs sm:text-sm" : "line-clamp-3"}`}>{service.shortDescription}</p>
        <Link
          href={`/services/${service.slug}`}
          className={`${compact ? "mt-3" : "mt-5"} inline-flex w-fit items-center gap-2 border-b border-kader-yellow pb-1.5 text-sm font-bold text-white transition-colors hover:text-kader-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow ${compact ? "text-xs sm:text-sm" : ""}`}
        >
          {t(locale, "تفاصيل الخدمة")} <span aria-hidden="true" className={`transition-transform duration-300 ${locale === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>{locale === "ar" ? "←" : "→"}</span>
        </Link>
      </div>
    </motion.article>
  );
}

export function ServicesBentoGallery({ services, variant = "all", locale = "en" }: ServicesBentoGalleryProps): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(true);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateViewport = (): void => setIsMobileViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);
  const compact = variant === "home";

  return (
    <section
      ref={sectionRef}
      aria-labelledby={compact ? "home-services-title" : "all-services-title"}
      className={compact ? "services-section relative isolate overflow-hidden pb-8 pt-14 sm:pb-10 sm:pt-16" : "services-section relative isolate overflow-hidden py-14 sm:py-16 lg:py-20"}
    >
      <ServicesWorldMap variant="light" />
      <div className="container-shell relative z-10">
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold text-kader-blue">{t(locale, "خدماتنا")}</p>
            <h2 id={compact ? "home-services-title" : "all-services-title"} className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">
              {t(locale, compact ? "مسارات متعددة لاحتياجات مختلفة" : "حلول نقل وخدمات لوجستية وفق احتياجك")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              {t(locale, compact ? "استكشف مجالات الخدمة واختر المسار الأقرب لشحنتك" : "تعرّف على خدماتنا، واطّلع على تفاصيل كل مسار قبل إرسال طلبك")}
            </p>
          </div>
          {compact ? <Link className="w-fit border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy" href="/services">{t(locale, "عرض جميع الخدمات")}</Link> : null}
        </div>

        <div className={compact ? "relative h-auto min-h-0" : "relative"}>
          <div className={compact
            ? "grid h-auto auto-rows-[30rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            : "grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"}>
            {services.map((service, index) => (
              <BentoServiceCard
                key={service.slug}
                service={service}
                index={index}
                progress={scrollYProgress}
                compact={compact}
                isMobileViewport={isMobileViewport}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
