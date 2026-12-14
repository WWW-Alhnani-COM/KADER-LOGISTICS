"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { t, type Locale } from "@/lib/messages";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface AudienceCard {
  audience: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  accent: "yellow" | "blue";
}

interface CardDealItemProps {
  card: AudienceCard;
  index: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
  isMobileViewport: boolean;
  locale: Locale;
}

const AUDIENCE_CARDS: AudienceCard[] = [
  {
    audience: "للأفراد",
    title: "شحنة شخصية أو احتياج خاص؟",
    description:
      "ابدأ بتحديد نوع الشحنة والوجهة، وسنراجع المعلومات اللازمة لدراسة الخدمة.",
    linkLabel: "خدمات الأفراد",
    href: "/individuals",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "حاويات شحن مرتبة في ميناء بحري",
    accent: "yellow",
  },
  {
    audience: "للشركات",
    title: "احتياجات نقل مرتبطة بأعمالك",
    description:
      "اعرض طبيعة نشاطك واحتياجات الشحن لنتمكن من دراسة الخيارات اللوجستية المناسبة.",
    linkLabel: "حلول الشركات",
    href: "/business",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "مستودع لوجستي وتجهيز البضائع للشحن",
    accent: "blue",
  },
];

const NOTCH_BLOCK = 80;
const ARROW_DISC = 64;
const NOTCH_FILLET = 28;
const SECTION_SURFACE = "#FFFFFF";

function CardDealItem({
  card,
  index,
  progress,
  reduceMotion,
  isMobileViewport,
  locale,
}: CardDealItemProps): React.JSX.Element {
  const start = index === 0 ? 0.08 : 0.28;
  const end = index === 0 ? 0.58 : 0.78;
  const direction = index === 0 ? -1 : 1;

  // Keep the original scroll-driven entrance in 2D: horizontal/vertical travel,
  // opacity, and the blue image wash. No perspective or 3D rotations.
  const x = useTransform(progress, [start, end], [direction * 170, 0]);
  const y = useTransform(progress, [start, end], [220, 0]);
  const opacity = useTransform(progress, [start, start + 0.12, end, 1], [0, 1, 1, 1]);
  const tintOpacity = useTransform(
    progress,
    [start + 0.08, start + 0.28, end, end + 0.16],
    [0, 0.2, 0.2, 0],
  );

  const accentClass =
    card.accent === "yellow"
      ? "group-hover:bg-kader-yellow"
      : "group-hover:bg-kader-blue";
  const accentTextClass =
    card.accent === "yellow"
      ? "group-hover:text-kader-navy"
      : "group-hover:text-white";

  return (
    <motion.article
      className="relative min-w-0"
      style={{
        x: reduceMotion || isMobileViewport ? 0 : x,
        y: reduceMotion || isMobileViewport ? 0 : y,
        opacity: reduceMotion || isMobileViewport ? 1 : opacity,
      }}
    >
      <Link
        href={card.href}
        className="group block rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-kader-yellow focus-visible:ring-offset-4 focus-visible:ring-offset-white"
      >
        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[#10243A]">
            <Image
              src={card.image}
              alt={t(locale, card.imageAlt)}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#0A45FF]"
              style={{ opacity: reduceMotion || isMobileViewport ? 0 : tintOpacity }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182B]/45 via-transparent to-black/10"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-5">
              <span className="rounded-full border border-white/45 bg-[#06182B]/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                {t(locale, card.audience)}
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0"
            style={{
              width: NOTCH_BLOCK,
              height: NOTCH_BLOCK,
              borderTopLeftRadius: NOTCH_BLOCK - ARROW_DISC / 2,
              background: SECTION_SURFACE,
            }}
          />
          {[
            { bottom: NOTCH_BLOCK, right: 0 },
            { bottom: 0, right: NOTCH_BLOCK },
          ].map((position, cornerIndex) => (
            <div
              key={cornerIndex}
              aria-hidden="true"
              className="absolute"
              style={{
                ...position,
                width: NOTCH_FILLET,
                height: NOTCH_FILLET,
                background: `radial-gradient(circle at top left, transparent ${NOTCH_FILLET - 0.5}px, ${SECTION_SURFACE} ${NOTCH_FILLET}px)`,
              }}
            />
          ))}
          <span
            aria-hidden="true"
            className={`absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-white text-kader-navy transition-[background-color,color,transform] duration-300 group-hover:scale-105 ${accentClass} ${accentTextClass}`}
            style={{ width: ARROW_DISC, height: ARROW_DISC }}
          >
            <span className="text-2xl leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </span>
        </div>

        <div className="px-1 pb-2 pt-5 text-start">
          <h3 className="text-xl font-bold tracking-tight text-kader-navy sm:text-2xl">
            {t(locale, card.title)}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600 sm:text-[0.95rem]">
            {t(locale, card.description)}
          </p>
          <span className="mt-3 inline-flex items-center gap-2 border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy transition-colors group-hover:text-kader-blue">
            {t(locale, card.linkLabel)}
            <span aria-hidden="true">←</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function AudienceCardDeal({ locale = "ar" }: { locale?: Locale }): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateViewport = (): void => setIsMobileViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.42],
    [1, 1, 0.72],
  );
  const headingY = useTransform(scrollYProgress, [0, 0.42], [0, -24]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="audience-deal-title"
      className="relative isolate min-h-0 overflow-visible bg-white py-16 sm:py-20 lg:min-h-[180vh] lg:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-slate-200"
      />

      <div
        aria-hidden="true"
        className="logistics-motion pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="logistics-route-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F5B82E" stopOpacity=".08" />
              <stop offset=".52" stopColor="#F5B82E" stopOpacity=".42" />
              <stop offset="1" stopColor="#F5B82E" stopOpacity=".08" />
            </linearGradient>
            <linearGradient id="logistics-route-blue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#183B5B" stopOpacity=".04" />
              <stop offset=".5" stopColor="#183B5B" stopOpacity=".22" />
              <stop offset="1" stopColor="#183B5B" stopOpacity=".04" />
            </linearGradient>
          </defs>
          <path id="logistics-route-air" className="logistics-route logistics-route--air" d="M-80 250 C 180 80, 310 430, 570 270 S 980 80, 1520 245" stroke="url(#logistics-route-gold)" strokeWidth="2" strokeLinecap="round" />
          <path id="logistics-route-sea" className="logistics-route logistics-route--sea" d="M-100 620 C 180 430, 360 790, 650 600 S 1110 430, 1530 650" stroke="url(#logistics-route-blue)" strokeWidth="2.2" strokeLinecap="round" />
          <path id="logistics-route-land" className="logistics-route logistics-route--land" d="M120 900 C 300 700, 430 780, 620 500 S 1020 300, 1320 -40" stroke="url(#logistics-route-gold)" strokeWidth="1.6" strokeLinecap="round" />
          <circle className="logistics-motion-node" r="4" fill="#F5B82E" opacity=".72">
            <animateMotion dur="13s" repeatCount="indefinite" rotate="auto"><mpath href="#logistics-route-air" /></animateMotion>
          </circle>
          <circle className="logistics-motion-node" r="3.5" fill="#183B5B" opacity=".48">
            <animateMotion dur="17s" repeatCount="indefinite" rotate="auto"><mpath href="#logistics-route-sea" /></animateMotion>
          </circle>
          <circle className="logistics-motion-node" r="3" fill="#F5B82E" opacity=".56">
            <animateMotion dur="19s" repeatCount="indefinite" rotate="auto"><mpath href="#logistics-route-land" /></animateMotion>
          </circle>
        </svg>
        <span className="logistics-motion-glow logistics-motion-glow--one" />
        <span className="logistics-motion-glow logistics-motion-glow--two" />
      </div>

      <div className="container-shell relative z-10 lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16">
        <motion.div
          className="mb-8 max-w-2xl sm:mb-10"
          style={{
            opacity: reduceMotion || isMobileViewport ? 1 : headingOpacity,
            y: reduceMotion || isMobileViewport ? 0 : headingY,
          }}
        >
          <p className="mb-3 text-sm font-bold text-kader-blue">{t(locale, "اختر مسارك")}</p>
          <h2
            id="audience-deal-title"
            className="text-3xl font-bold leading-snug text-kader-navy sm:text-4xl"
          >
            {t(locale, "خدمات مصممة لاحتياجك")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
            {t(locale, "سواء كانت شحنتك شخصية أو مرتبطة بأعمالك، ابدأ من المسار المناسب لك.")}
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-7 lg:grid-cols-2 lg:gap-6">
          {AUDIENCE_CARDS.map((card, index) => (
            <CardDealItem
              key={card.href}
              card={card}
              index={index}
              progress={scrollYProgress}
              reduceMotion={Boolean(reduceMotion)}
              isMobileViewport={isMobileViewport}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AudienceCardDeal;
