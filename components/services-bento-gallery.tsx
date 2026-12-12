"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { ServiceItem } from "@/lib/site-data";

const SERVICE_IMAGES = [
  "https://cdn.21st.dev/assets/mirror/3e/3ea6deb405209841367127ed1dce82f2a65106e5d46f071d3e4e5cad9e97e107.jpg",
  "https://cdn.21st.dev/assets/mirror/7b/7bab093fa5169b8c409e68df5c59cd492d82dd295b9b275fed683365412da1f2.jpg",
  "https://cdn.21st.dev/assets/mirror/63/63e7ed2d249b88910e9f9fac52566c9d94509aebcce2b37279d5cd4ef17b9de5.jpg",
  "https://cdn.21st.dev/assets/mirror/c7/c7a6c78002305930a66e36564241258be1a67b255b3d3b0b98ce6a13c206b03f.jpg",
  "https://cdn.21st.dev/assets/mirror/11/118263dadc56a8ce8dcbca46d389d0574a91aa00d43edda9692f5c38bb551c5c.jpg",
] as const;

interface ServicesBentoGalleryProps {
  services: readonly ServiceItem[];
  variant?: "home" | "all";
}

interface BentoServiceCardProps {
  service: ServiceItem;
  index: number;
  progress: MotionValue<number>;
  compact: boolean;
  isMobileViewport: boolean;
}

function BentoServiceCard({ service, index, progress, compact, isMobileViewport }: BentoServiceCardProps): React.JSX.Element {
  const reduceMotion = useReducedMotion();
  const offset = index % 2 === 0 ? 64 : -64;
  const y = useTransform(progress, [0, 0.45, 1], [offset, offset * 0.35, 0]);
  const scale = useTransform(progress, [0, 0.55, 1], [0.91, 0.97, 1]);
  const image = SERVICE_IMAGES[index % SERVICE_IMAGES.length];

  const layoutClass = compact
    ? "lg:col-span-1 lg:row-span-1"
    : index === 0 ? "lg:col-span-7 lg:row-span-2"
      : index === 1 || index === 2 ? "lg:col-span-5" : "lg:col-span-4";

  return (
    <motion.article
      className={`group relative isolate ${compact ? "min-h-[30rem] lg:min-h-0" : "min-h-64 lg:min-h-0"} overflow-hidden rounded-[1.35rem] bg-kader-navy shadow-[0_14px_38px_rgba(16,36,58,0.12)] ${layoutClass}`}
      style={{
        y: reduceMotion || isMobileViewport ? 0 : y,
        scale: reduceMotion || isMobileViewport ? 1 : scale,
        opacity: 1,
      }}
    >
      <Image src={image} alt="" aria-hidden="true" draggable={false} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 70vw" unoptimized className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081827] via-[#10243a]/55 to-[#10243a]/10" />
      <div className="absolute inset-x-0 top-0 h-1 bg-kader-yellow opacity-90" />
      <div className={`flex h-full ${compact ? "min-h-[30rem] p-6 sm:p-8" : "min-h-64 p-6 sm:p-8"} flex-col justify-end text-white lg:min-h-0`}>
        <span className="mb-3 block h-px w-10 bg-kader-yellow" />
        <h3 className={`max-w-xl font-bold leading-snug ${compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"}`}>{service.title}</h3>
        <p className={`mt-1.5 max-w-lg text-sm leading-6 text-white/80 ${compact ? "line-clamp-2 text-xs sm:text-sm" : ""}`}>{service.shortDescription}</p>
        <Link href={`/services/${service.slug}`} className={`${compact ? "mt-3" : "mt-4"} inline-flex w-fit items-center gap-2 border-b border-kader-yellow pb-1 text-sm font-bold text-white transition-colors hover:text-kader-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow ${compact ? "text-xs sm:text-sm" : ""}`}>
          تفاصيل الخدمة <span aria-hidden="true">←</span>
        </Link>
      </div>
    </motion.article>
  );
}

export function ServicesBentoGallery({ services, variant = "all" }: ServicesBentoGalleryProps): React.JSX.Element {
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
    <section ref={sectionRef} aria-labelledby={compact ? "home-services-title" : "all-services-title"}
      className={compact ? "relative pb-8 pt-14 sm:pb-10 sm:pt-16 lg:min-h-0" : "relative py-16 sm:py-20 lg:min-h-[235vh]"}>
      <div className="container-shell">
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold text-kader-blue">خدماتنا</p>
            <h2 id={compact ? "home-services-title" : "all-services-title"} className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl">
              {compact ? "مسارات متعددة لاحتياجات مختلفة" : "حلول نقل وخدمات لوجستية وفق احتياجك"}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              {compact ? "استكشف مجالات الخدمة واختر المسار الأقرب لشحنتك" : "تعرّف على خدماتنا، واطّلع على تفاصيل كل مسار قبل إرسال طلبك"}
            </p>
          </div>
          {compact ? <Link className="w-fit border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy" href="/services">عرض جميع الخدمات</Link> : null}
        </div>

        <div className={compact ? "relative h-auto min-h-0" : "relative h-auto min-h-0 lg:sticky lg:top-20 lg:h-[calc(100svh-6rem)] lg:min-h-[42rem]"}>
          <div className={compact
            ? "grid h-auto auto-rows-[30rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[30rem] lg:grid-cols-3"
            : "grid h-auto auto-rows-[minmax(16rem,auto)] grid-cols-1 gap-3 sm:grid-cols-2 lg:h-full lg:auto-rows-auto lg:grid-cols-12 lg:grid-rows-3"}>
            {services.map((service, index) => <BentoServiceCard key={service.slug} service={service} index={index} progress={scrollYProgress} compact={compact} isMobileViewport={isMobileViewport} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
