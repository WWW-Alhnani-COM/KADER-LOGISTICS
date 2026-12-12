"use client";

import Link from "next/link";
import { useRef } from "react";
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
  accent: "yellow" | "blue";
}

interface CardDealItemProps {
  card: AudienceCard;
  index: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}

const AUDIENCE_CARDS: AudienceCard[] = [
  {
    audience: "للأفراد",
    title: "شحنة شخصية أو احتياج خاص؟",
    description:
      "ابدأ بتحديد نوع الشحنة والوجهة، وسنراجع المعلومات اللازمة لدراسة الخدمة.",
    linkLabel: "خدمات الأفراد",
    href: "/individuals",
    accent: "yellow",
  },
  {
    audience: "للشركات",
    title: "احتياجات نقل مرتبطة بأعمالك",
    description:
      "اعرض طبيعة نشاطك واحتياجات الشحن لنتمكن من دراسة الخيارات اللوجستية المناسبة.",
    linkLabel: "حلول الشركات",
    href: "/business",
    accent: "blue",
  },
];

function CardDealItem({
  card,
  index,
  progress,
  reduceMotion,
}: CardDealItemProps): React.JSX.Element {
  const start = index === 0 ? 0.08 : 0.28;
  const end = index === 0 ? 0.58 : 0.78;
  const direction = index === 0 ? -1 : 1;
  const x = useTransform(progress, [start, end], [direction * 170, 0]);
  const y = useTransform(progress, [start, end], [220, 0]);
  const rotateX = useTransform(progress, [start, end], [28, 0]);
  const rotateY = useTransform(progress, [start, end], [direction * 62, 0]);
  const rotateZ = useTransform(progress, [start, end], [direction * 13, 0]);
  const opacity = useTransform(progress, [start, start + 0.12, end], [0, 1, 1]);
  const tintOpacity = useTransform(
    progress,
    [start + 0.08, start + 0.28, end, end + 0.16],
    [0, 0.88, 0.88, 0],
  );
  const textColor = useTransform(
    progress,
    [start + 0.08, start + 0.28, end, end + 0.16],
    ["#10243a", "#ffffff", "#ffffff", "#10243a"],
  );
  const descriptionColor = useTransform(
    progress,
    [start + 0.08, start + 0.28, end, end + 0.16],
    ["#475569", "#ffffff", "#ffffff", "#475569"],
  );

  const accentClass =
    card.accent === "yellow"
      ? "border-kader-yellow"
      : "border-kader-blue";

  return (
    <motion.article
      className="relative isolate min-h-[21rem] overflow-hidden rounded-[1.65rem] border border-white/10 bg-white p-7 text-kader-navy shadow-[0_28px_90px_rgba(0,0,0,0.28)] sm:min-h-[24rem] sm:p-10"
      style={{
        x: reduceMotion ? 0 : x,
        y: reduceMotion ? 0 : y,
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        rotateZ: reduceMotion ? 0 : rotateZ,
        opacity: reduceMotion ? 1 : opacity,
        transformPerspective: 1100,
        transformOrigin: index === 0 ? "right bottom" : "left bottom",
      }}
    >
      <div className={`absolute inset-y-0 right-0 w-1.5 ${accentClass} border-r-4`} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_100%_0%,rgba(10,69,255,0.96),rgba(10,69,255,0.72)_42%,rgba(10,69,255,0)_78%)]"
        style={{ opacity: reduceMotion ? 0 : tintOpacity }}
      />
      <motion.div
        className="relative flex h-full min-h-[18rem] flex-col justify-between sm:min-h-[17rem]"
        style={{ color: reduceMotion ? "#10243a" : textColor }}
      >
        <div>
          <p className="text-sm font-bold text-current">{card.audience}</p>
          <h3 className="mt-5 max-w-lg text-2xl font-bold leading-[1.55] text-current sm:text-3xl">
            {card.title}
          </h3>
          <p className="mt-4 max-w-lg text-sm leading-8 sm:text-base"
            style={{ color: reduceMotion ? "#475569" : descriptionColor }}>
            {card.description}
          </p>
        </div>
        <Link
          href={card.href}
          className="mt-8 inline-flex min-h-12 w-fit items-center border-b-2 border-kader-yellow pb-1 text-sm font-bold text-current transition-colors hover:text-kader-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-blue"
        >
          {card.linkLabel}
          <span className="mr-3" aria-hidden="true">←</span>
        </Link>
      </motion.div>
    </motion.article>
  );
}

export function AudienceCardDeal(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const headingOpacity = useTransform(scrollYProgress, [0, 0.2, 0.42], [1, 1, 0.72]);
  const headingY = useTransform(scrollYProgress, [0, 0.42], [0, -24]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="audience-deal-title"
      className="relative isolate min-h-0 overflow-clip bg-[#06182B] py-20 sm:py-24 lg:min-h-[190vh] lg:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -bottom-52 left-1/2 h-[38rem] w-[58rem] -translate-x-1/2 rounded-full bg-[#0A45FF]/25 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-kader-yellow/70 to-transparent" />
      </div>

      <div className="container-shell lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16">
        <motion.div
          className="mb-10 max-w-2xl sm:mb-14"
          style={{
            opacity: reduceMotion ? 1 : headingOpacity,
            y: reduceMotion ? 0 : headingY,
          }}
        >
          <p className="mb-4 text-sm font-bold text-kader-yellow">اختر مسارك</p>
          <h2
            id="audience-deal-title"
            className="text-3xl font-bold leading-snug text-white sm:text-4xl"
          >
            خدمات مصممة لاحتياجك
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
            سواء كانت شحنتك شخصية أو مرتبطة بأعمالك، ابدأ من المسار المناسب لك.
          </p>
        </motion.div>

        <div className="grid gap-5 [perspective:1400px] lg:grid-cols-2 lg:gap-7">
          {AUDIENCE_CARDS.map((card, index) => (
            <CardDealItem
              key={card.href}
              card={card}
              index={index}
              progress={scrollYProgress}
              reduceMotion={Boolean(reduceMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AudienceCardDeal;
