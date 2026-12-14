import { WorldTrackingMap } from "@/components/world-tracking-map";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  logisticsMotion?: boolean;
  cargoGeometry?: boolean;
  worldTrackingMap?: boolean;
}

export function PageIntro({ eyebrow, title, description, logisticsMotion = false, cargoGeometry = false, worldTrackingMap = false }: PageIntroProps): React.JSX.Element {
  return (
    <section className={`relative isolate overflow-hidden bg-kader-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pt-36 ${logisticsMotion ? "page-intro-logistics" : ""}`}>
      {worldTrackingMap ? <WorldTrackingMap /> : null}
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
      {cargoGeometry ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[58%] overflow-hidden opacity-70">
          <svg className="h-full w-full" viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="cargo-outline" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8FB4D2" stopOpacity=".02" />
                <stop offset=".55" stopColor="#8FB4D2" stopOpacity=".24" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity=".16" />
              </linearGradient>
              <pattern id="cargo-corrugation" width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M3 0V12" stroke="#A9C4DB" strokeOpacity=".22" strokeWidth="1" />
              </pattern>
            </defs>
            <g stroke="url(#cargo-outline)" strokeWidth="1.5">
              <path d="M65 130 270 62l230 72-207 78-228-82Z" />
              <path d="M65 130v185l228 83V212M293 398l207-78V134M270 62v178" />
              <path d="M340 250 555 174l260 83-225 86-250-93Z" />
              <path d="M340 250v158l250 91V343M590 499l225-86V257" />
              <path d="M555 174v169" />
              <path d="M95 142v158M125 153v158M155 164v158M185 175v158M215 186v158M245 197v158" />
              <path d="M370 261v151M400 272v151M430 283v151M460 294v151M490 305v151M520 316v151" />
            </g>
            <path d="M65 130 293 212l207-78M340 250l250 93 225-86" stroke="#F5B82E" strokeOpacity=".22" strokeWidth="2" />
            <path d="M0 450H900M0 470H900" stroke="#8FB4D2" strokeOpacity=".08" strokeDasharray="4 12" />
          </svg>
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
