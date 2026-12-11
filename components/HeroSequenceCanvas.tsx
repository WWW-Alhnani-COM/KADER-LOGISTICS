"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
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
  const arabicContentRef = useRef<HTMLDivElement>(null);
  const englishContentRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: FRAME_COUNT }, () => null),
  );
  const currentFrameRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const arabicContent = arabicContentRef.current;
    const englishContent = englishContentRef.current;

    if (
      !section ||
      !stage ||
      !canvas ||
      !arabicContent ||
      !englishContent
    ) {
      return;
    }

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
    const startsInArabic = locale === "ar";

    gsap.set(arabicContent, {
      autoAlpha: startsInArabic ? 1 : 0,
      y: startsInArabic ? 0 : 22,
    });
    gsap.set(englishContent, {
      autoAlpha: startsInArabic ? 0 : 1,
      y: startsInArabic ? 22 : 0,
    });
    arabicContent.setAttribute("aria-hidden", String(!startsInArabic));
    englishContent.setAttribute("aria-hidden", String(startsInArabic));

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
        onUpdate: () => {
          const englishIsActive = timeline.progress() >= 0.39;
          arabicContent.setAttribute("aria-hidden", String(englishIsActive));
          englishContent.setAttribute("aria-hidden", String(!englishIsActive));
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

      if (startsInArabic) {
        timeline.to(
          arabicContent,
          { autoAlpha: 0, y: -18, duration: 0.13, ease: "power2.in" },
          0.27,
        );
        timeline.to(
          englishContent,
          { autoAlpha: 1, y: 0, duration: 0.15, ease: "power2.out" },
          0.32,
        );
      } else {
        timeline.to(
          englishContent,
          { autoAlpha: 0, y: -18, duration: 0.13, ease: "power2.in" },
          0.27,
        );
        timeline.to(
          arabicContent,
          { autoAlpha: 1, y: 0, duration: 0.15, ease: "power2.out" },
          0.32,
        );
      }
    }, section);

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      animationContext.revert();
    };
  }, [locale]);

  const isArabic = locale === "ar";
  const gradientDirection =
    dir === "rtl" ? "bg-gradient-to-l" : "bg-gradient-to-r";
  const hudPosition =
    dir === "rtl" ? "right-6 sm:right-12" : "left-6 sm:left-12";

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

        <div className="container-shell absolute inset-0 z-10 flex items-center justify-center text-center">
          <div className="grid w-full grid-cols-1 items-center">
            <div
              ref={arabicContentRef}
              dir="rtl"
              lang="ar"
              className="col-start-1 row-start-1 mx-auto flex w-full max-w-2xl flex-col items-center px-1"
              style={{ opacity: 1, visibility: "visible" }}
            >
              <p className="mb-7 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#F5B82E] sm:mb-8 sm:text-sm">
                <span className="h-px w-10 bg-[#F5B82E]" />
                كادر للخدمات اللوجستية
              </p>

              <h1 className="mx-auto max-w-[13ch] text-4xl font-bold leading-[1.38] tracking-tight text-white sm:text-6xl sm:leading-[1.3] lg:text-7xl">
                نربط مسارات
                <br />
                <span className="text-[#F5B82E]">العالم بأعمالك</span>
              </h1>

              <p className="mx-auto mt-7 max-w-xl px-2 text-sm leading-[2.05] text-slate-200 sm:mt-8 sm:text-lg sm:leading-[1.95]">
                حلول شحن بحرية وجوية وبرية، نبدأ فيها بفهم احتياج شحنتك والوجهة المقصودة
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3 sm:mt-11">
                <Link
                  href="/quote"
                  className="inline-flex min-h-14 items-center justify-center bg-[#F5B82E] px-7 text-sm font-bold text-[#10243A] transition-colors hover:bg-[#ffd36a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  اطلب عرض سعر
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-14 items-center justify-center border border-white/65 px-7 text-sm font-semibold text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  استكشف خدماتنا
                </Link>
              </div>
            </div>

            <div
              ref={englishContentRef}
              dir="ltr"
              lang="en"
              className="col-start-1 row-start-1 mx-auto flex w-full max-w-2xl flex-col items-center px-1 font-english"
              style={{ opacity: 0, visibility: "hidden" }}
            >
              <p className="mb-7 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#F5B82E] sm:mb-8 sm:text-sm">
                <span className="h-px w-10 bg-[#F5B82E]" />
                KADER LOGISTICS
              </p>

              <h2 className="mx-auto max-w-[13ch] text-4xl font-bold leading-[1.2] tracking-[-0.045em] text-white sm:text-6xl sm:leading-[1.15] lg:text-7xl">
                Connecting
                <br />
                <span className="text-[#F5B82E]">your world</span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl px-2 text-sm leading-[1.9] text-slate-200 sm:mt-8 sm:text-lg sm:leading-[1.85]">
                Sea, air and land freight solutions shaped around your shipment and destination
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3 sm:mt-11">
                <Link
                  href="/quote"
                  className="inline-flex min-h-14 items-center justify-center bg-[#F5B82E] px-7 text-sm font-bold text-[#10243A] transition-colors hover:bg-[#ffd36a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Request a quote
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-14 items-center justify-center border border-white/65 px-7 text-sm font-semibold text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Explore services
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`absolute top-10 z-20 flex items-center gap-3 text-[10px] tracking-[0.2em] text-white/70 ${hudPosition}`}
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
