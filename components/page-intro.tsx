interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  logisticsMotion?: boolean;
}

export function PageIntro({ eyebrow, title, description, logisticsMotion = false }: PageIntroProps): React.JSX.Element {
  return (
    <section className={`relative isolate overflow-hidden bg-kader-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pt-36 ${logisticsMotion ? "page-intro-logistics" : ""}`}>
      {logisticsMotion ? (
        <div aria-hidden="true" className="page-intro-motion pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="services-route-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F5B82E" stopOpacity=".04" />
                <stop offset=".5" stopColor="#F5B82E" stopOpacity=".48" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity=".05" />
              </linearGradient>
              <linearGradient id="services-route-blue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#8FB4D2" stopOpacity=".03" />
                <stop offset=".5" stopColor="#8FB4D2" stopOpacity=".3" />
                <stop offset="1" stopColor="#8FB4D2" stopOpacity=".03" />
              </linearGradient>
            </defs>
            <path id="services-route-air" className="logistics-route logistics-route--air" d="M-80 130 C 180 -10, 320 250, 570 125 S 1000 5, 1520 140" stroke="url(#services-route-gold)" strokeWidth="2" strokeLinecap="round" />
            <path id="services-route-sea" className="logistics-route logistics-route--sea" d="M-100 390 C 180 230, 380 500, 650 350 S 1110 230, 1530 400" stroke="url(#services-route-blue)" strokeWidth="2.2" strokeLinecap="round" />
            <path id="services-route-land" className="logistics-route logistics-route--land" d="M120 560 C 300 400, 430 470, 620 270 S 1020 130, 1320 -40" stroke="url(#services-route-gold)" strokeWidth="1.6" strokeLinecap="round" />
            <circle className="logistics-motion-node" r="4" fill="#F5B82E" opacity=".72"><animateMotion dur="16s" repeatCount="indefinite" rotate="auto"><mpath href="#services-route-air" /></animateMotion></circle>
            <circle className="logistics-motion-node" r="3.5" fill="#A9C4DB" opacity=".55"><animateMotion dur="21s" repeatCount="indefinite" rotate="auto"><mpath href="#services-route-sea" /></animateMotion></circle>
            <circle className="logistics-motion-node" r="3" fill="#F5B82E" opacity=".58"><animateMotion dur="24s" repeatCount="indefinite" rotate="auto"><mpath href="#services-route-land" /></animateMotion></circle>
          </svg>
          <span className="logistics-motion-glow logistics-motion-glow--one" />
          <span className="logistics-motion-glow logistics-motion-glow--two" />
        </div>
      ) : null}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 z-0 hidden w-1/3 border-r border-white/10 md:block" />
      <div className="container-shell relative z-10">
        <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-kader-yellow"><span className="h-px w-8 bg-kader-yellow" />{eyebrow}</p>
        <h1 className="max-w-4xl text-3xl font-bold leading-[1.45] sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">{description}</p>
      </div>
      <div className="absolute bottom-0 right-0 z-10 h-1.5 w-24 bg-kader-yellow" />
    </section>
  );
}
