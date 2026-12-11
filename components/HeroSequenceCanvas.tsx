"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAME_COUNT = 59;
const LAST_FRAME_INDEX = FRAME_COUNT - 1;

type Direction = "rtl" | "ltr";
type Locale = "ar" | "en";

interface HeroSequenceCanvasProps {
  dir?: Direction;
  locale?: Locale;
}

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const ctaVariants: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    boxShadow: "0 14px 34px rgba(245, 184, 46, 0.24)",
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.12, ease: "easeOut" },
  },
};

const arrowVariants: Variants = {
  rest: { x: 0 },
  hover: {
    x: -5,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

const arrowVariantsLtr: Variants = {
  rest: { x: 0 },
  hover: {
    x: 5,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

function getFramePath(index: number): string {
  const paddedIndex = String(index).padStart(2, "0");
  return `/sequence/frame_${paddedIndex}_delay-0.067s.webp`;
}

function loadFrame(index: number): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = getFramePath(index + 1);
  });
}

export function HeroSequenceCanvas({
  dir = "rtl",
  locale = "ar",
}: HeroSequenceCanvasProps): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: FRAME_COUNT }, () => null),
  );
  const currentFrameRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;

    if (!section || !stage || !canvas) return;

    let disposed = false;

    const drawFrame = (requestedIndex: number): void => {
      const context = canvas.getContext("2d");
      if (!context) return;

      const images = imagesRef.current;
      const image =
        images[requestedIndex] ??
        images
          .slice(0, requestedIndex + 1)
          .reverse()
          .find((candidate): candidate is HTMLImageElement => candidate !== null) ??
        images.find((candidate): candidate is HTMLImageElement => candidate !== null);

      if (!image) return;

      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      const pixelRatio = Math.max(1, window.devicePixelRatio || 1);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#10243A";
      context.fillRect(0, 0, width, height);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";

      const scale = Math.max(
        width / image.naturalWidth,
        height / image.naturalHeight,
      );
      const renderedWidth = image.naturalWidth * scale;
      const renderedHeight = image.naturalHeight * scale;
      const offsetX = (width - renderedWidth) / 2;
      const offsetY = (height - renderedHeight) / 2;

      context.drawImage(image, offsetX, offsetY, renderedWidth, renderedHeight);
    };

    const updateSequence = (progress: number): void => {
      const safeProgress = Math.min(1, Math.max(0, progress));
      const frameIndex = Math.min(
        LAST_FRAME_INDEX,
        Math.floor(safeProgress * FRAME_COUNT),
      );

      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);
    };

    const handleResize = (): void => {
      drawFrame(currentFrameRef.current);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(stage);
    window.addEventListener("resize", handleResize);

    const firstFramePromise = loadFrame(0).then((image) => {
      if (disposed || !image) return;
      imagesRef.current[0] = image;
      drawFrame(0);
    });

    void firstFramePromise.then(async () => {
      const remainingFramePromises = Array.from(
        { length: LAST_FRAME_INDEX },
        async (_, index) => {
          const image = await loadFrame(index + 1);
          if (disposed || !image) return;

          imagesRef.current[index + 1] = image;
          if (index + 1 <= currentFrameRef.current) {
            drawFrame(currentFrameRef.current);
          }
        },
      );

      await Promise.all(remainingFramePromises);
      if (!disposed) drawFrame(currentFrameRef.current);
    });

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const animationContext = gsap.context(() => {
      if (reducedMotion) {
        updateSequence(0);
        return;
      }

      const playhead = { progress: 0 };
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          pin: stage,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(
        playhead,
        {
          progress: 1,
          duration: 1,
          ease: "none",
          onUpdate: () => updateSequence(playhead.progress),
        },
        0,
      );
    }, section);

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      animationContext.revert();
    };
  }, []);

  const isArabic = locale === "ar";
  const gradientDirection =
    dir === "rtl" ? "bg-gradient-to-l" : "bg-gradient-to-r";
  const contentAlignment = dir === "rtl" ? "text-right" : "text-left";

  return (
    <section
      ref={sectionRef}
      dir={dir}
      lang={locale}
      aria-label={
        isArabic
          ? "المشهد الرئيسي لكادر للخدمات اللوجستية"
          : "KADER Logistics hero"
      }
      id="home-hero-sequence"
      className="relative h-[300vh] bg-[#10243A] motion-reduce:h-screen"
    >
      <div
        ref={stageRef}
        className="relative h-screen h-[100svh] w-screen overflow-hidden bg-[#10243A]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${gradientDirection} from-[#10243A]/85 via-[#10243A]/45 to-[#10243A]/10`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10243A]/45 via-transparent to-[#10243A]/15"
        />

        <div
          className={`container-shell absolute inset-0 z-10 flex items-center pb-12 pt-24 sm:pb-16 sm:pt-28 ${contentAlignment}`}
        >
          <motion.div
            className={`w-full max-w-2xl ${isArabic ? "font-arabic" : "font-english"}`}
            variants={contentVariants}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.p
              variants={itemVariants}
              className="mb-5 flex items-center gap-3 text-xs font-semibold text-[#F5B82E] sm:mb-6 sm:text-sm"
            >
              <span aria-hidden="true" className="h-px w-9 shrink-0 bg-[#F5B82E] sm:w-12" />
              {isArabic ? "كادر للخدمات اللوجستية" : "KADER LOGISTICS"}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="max-w-[13ch] text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.16] tracking-[-0.035em] text-white"
            >
              {isArabic ? (
                <>
                  نربط مسارات
                  <br />
                  <span className="text-[#F5B82E]">العالم بأعمالك.</span>
                </>
              ) : (
                <>
                  Connecting
                  <br />
                  <span className="text-[#F5B82E]">your world.</span>
                </>
              )}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-sm leading-8 text-slate-100/95 sm:mt-7 sm:text-lg sm:leading-relaxed"
            >
              {isArabic
                ? "حلول شحن بحرية وجوية وبرية، نبدأ فيها بفهم احتياج شحنتك والوجهة المقصودة."
                : "Sea, air and land freight solutions shaped around your shipment and destination."}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-10"
            >
              <motion.div
                className="w-full min-[420px]:w-auto"
                variants={ctaVariants}
                initial="rest"
                whileHover={shouldReduceMotion ? undefined : "hover"}
                whileTap={shouldReduceMotion ? undefined : "tap"}
              >
                <Link
                  href="/quote"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#F5B82E] px-7 text-sm font-bold text-[#10243A] shadow-[0_8px_24px_rgba(245,184,46,0.16)] transition-colors hover:bg-[#ffd36a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[420px]:w-auto"
                >
                  {isArabic ? "اطلب عرض سعر" : "Request a quote"}
                  <motion.span
                    aria-hidden="true"
                    variants={isArabic ? arrowVariants : arrowVariantsLtr}
                    className="inline-flex"
                  >
                    <svg viewBox="0 0 20 20" className={`size-4 ${isArabic ? "" : "rotate-180"}`} fill="none">
                      <path
                        d="M17 10H3m0 0 6-6m-6 6 6 6"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                </Link>
              </motion.div>

              <motion.div
                className="w-full min-[420px]:w-auto"
                variants={ctaVariants}
                initial="rest"
                whileHover={shouldReduceMotion ? undefined : "hover"}
                whileTap={shouldReduceMotion ? undefined : "tap"}
              >
                <Link
                  href="/services"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 border border-white/65 bg-white/[0.04] px-7 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#F5B82E] hover:bg-white/[0.09] hover:text-[#F5B82E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[420px]:w-auto"
                >
                  {isArabic ? "استكشف خدماتنا" : "Explore services"}
                  <motion.span
                    aria-hidden="true"
                    variants={arrowVariants}
                    className="inline-flex"
                  >
                    <svg viewBox="0 0 20 20" className="size-4" fill="none">
                      <path
                        d="M17 10H3m0 0 6-6m-6 6 6 6"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className={`absolute top-10 z-20 flex items-center gap-3 text-[10px] tracking-[0.2em] text-white/70 ${dir === "rtl" ? "right-6 sm:right-12" : "left-6 sm:left-12"}`}
        >
          <span className="h-2 w-2 bg-[#F5B82E]" />
          K / LOGISTICS
          <span className="h-px w-10 bg-[#F5B82E]/70" />
          01—59
        </div>
      </div>
    </section>
  );
}
