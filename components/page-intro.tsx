import { WorldTrackingMap } from "@/components/world-tracking-map";
import { ServicesWorldMap } from "@/components/services-world-map";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  logisticsMotion?: boolean;
  cargoGeometry?: boolean;
  worldTrackingMap?: boolean;
  servicesWorldMap?: boolean;
  helpCenterPattern?: boolean;
  aboutBlueprint?: boolean;
  individualsPattern?: boolean;
  contactPattern?: boolean;
}

export function PageIntro({ eyebrow, title, description, logisticsMotion = false, cargoGeometry = false, worldTrackingMap = false, servicesWorldMap = false, helpCenterPattern = false, aboutBlueprint = false, individualsPattern = false, contactPattern = false }: PageIntroProps): React.JSX.Element {
  return (
    <section className={`relative isolate overflow-hidden bg-kader-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pt-36 ${logisticsMotion ? "page-intro-logistics" : ""}`}>
      {worldTrackingMap ? <WorldTrackingMap /> : null}
      {servicesWorldMap ? <ServicesWorldMap variant="dark" /> : null}
      {helpCenterPattern ? (
        <div aria-hidden="true" className="help-center-svg-pattern pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <svg className="help-center-svg-pattern__art absolute inset-0 h-full w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="help-route-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F5B82E" stopOpacity="0.02" />
                <stop offset="0.52" stopColor="#F5B82E" stopOpacity="0.42" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="help-route-blue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9ABBD5" stopOpacity="0.02" />
                <stop offset="0.5" stopColor="#9ABBD5" stopOpacity="0.28" />
                <stop offset="1" stopColor="#9ABBD5" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <g className="help-center-svg-pattern__routes" strokeLinecap="round">
              <path d="M-90 390 C 170 180, 340 520, 590 330 S 1030 110, 1530 310" stroke="url(#help-route-gold)" strokeWidth="2" strokeDasharray="5 13" />
              <path d="M-70 170 C 220 330, 360 40, 650 180 S 1110 440, 1510 150" stroke="url(#help-route-blue)" strokeWidth="1.6" strokeDasharray="3 12" />
              <path d="M170 560 Q 390 280 670 360 T 1260 250" stroke="#A9C4DB" strokeOpacity="0.12" strokeWidth="1.2" />
            </g>
            <g className="help-center-svg-pattern__illustrations" strokeWidth="1.5" strokeLinejoin="round">
              <g transform="translate(170 155)" stroke="#A9C4DB" strokeOpacity="0.24">
                <path d="M0 42 88 8l92 34-90 38L0 42Z" />
                <path d="M0 42v105l90 40V80M90 187l90-40V42M88 8v72" />
                <path d="m45 25 90 37M45 25v94M135 62v94" stroke="#F5B82E" strokeOpacity="0.34" />
                <path d="M-18 198h220" stroke="#A9C4DB" strokeOpacity="0.1" strokeDasharray="3 9" />
              </g>
              <g transform="translate(1070 100)" stroke="#A9C4DB" strokeOpacity="0.26">
                <path d="M0 0h116l34 34v154H0z" />
                <path d="M116 0v36h34M25 70h90M25 94h90M25 118h66" stroke="#F5B82E" strokeOpacity="0.38" />
                <rect x="25" y="142" width="12" height="12" rx="2" stroke="#F5B82E" strokeOpacity="0.48" />
                <path d="m28 148 3 3 5-6" stroke="#F5B82E" strokeOpacity="0.62" />
                <path d="M50 148h65" />
              </g>
              <g transform="translate(760 330)" stroke="#A9C4DB" strokeOpacity="0.16">
                <circle cx="0" cy="0" r="42" />
                <circle cx="0" cy="0" r="28" strokeDasharray="3 8" />
                <path d="M-12 0h24M0-12v24" stroke="#F5B82E" strokeOpacity="0.42" />
              </g>
            </g>
            <g fill="#F5B82E">
              <circle cx="170" cy="197" r="4" fillOpacity="0.52" />
              <circle cx="590" cy="330" r="4" fillOpacity="0.42" />
              <circle cx="760" cy="330" r="3" fillOpacity="0.48" />
              <circle cx="1070" cy="100" r="4" fillOpacity="0.5" />
              <circle cx="1260" cy="250" r="3" fillOpacity="0.4" />
            </g>
          </svg>
          <div className="help-center-svg-pattern__veil absolute inset-0" />
        </div>
      ) : null}
      {aboutBlueprint ? (
        <div aria-hidden="true" className="about-blueprint pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <svg className="about-blueprint__art absolute inset-0 h-full w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="about-blueprint-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F5B82E" stopOpacity=".02" />
                <stop offset=".5" stopColor="#F5B82E" stopOpacity=".38" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity=".03" />
              </linearGradient>
              <linearGradient id="about-blueprint-blue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9ABBD5" stopOpacity=".02" />
                <stop offset=".5" stopColor="#9ABBD5" stopOpacity=".24" />
                <stop offset="1" stopColor="#9ABBD5" stopOpacity=".02" />
              </linearGradient>
              <pattern id="about-blueprint-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" stroke="#A9C4DB" strokeOpacity=".07" strokeWidth=".8" />
              </pattern>
            </defs>
            <rect width="1440" height="560" fill="url(#about-blueprint-grid)" />
            <g className="about-blueprint__routes" strokeLinecap="round">
              <path d="M-80 420 C 160 230 340 470 560 320 S 1000 100 1510 280" stroke="url(#about-blueprint-gold)" strokeWidth="2" strokeDasharray="5 13" />
              <path d="M-60 150 C 220 310 390 50 650 180 S 1100 410 1500 130" stroke="url(#about-blueprint-blue)" strokeWidth="1.6" strokeDasharray="3 12" />
              <path d="M160 560 Q 390 280 700 350 T 1280 220" stroke="#A9C4DB" strokeOpacity=".12" strokeWidth="1.2" />
            </g>
            <g stroke="#A9C4DB" strokeOpacity=".23" strokeWidth="1.5" strokeLinejoin="round">
              <g transform="translate(145 165)">
                <path d="M0 36 82 4l86 32-84 36L0 36Z" />
                <path d="M0 36v100l84 38V72M84 174l84-38V36M82 4v68" />
                <path d="m42 20 84 36M42 20v90M126 56v90" stroke="#F5B82E" strokeOpacity=".34" />
                <path d="M-20 188h210" strokeDasharray="3 9" strokeOpacity=".5" />
              </g>
              <g transform="translate(1110 105)">
                <path d="M0 0h110l32 32v145H0z" />
                <path d="M110 0v34h32M22 65h90M22 88h90M22 111h66" stroke="#F5B82E" strokeOpacity=".38" />
                <rect x="22" y="133" width="12" height="12" rx="2" stroke="#F5B82E" strokeOpacity=".48" />
                <path d="m25 139 3 3 5-6M46 139h66" stroke="#F5B82E" strokeOpacity=".58" />
              </g>
              <g transform="translate(770 345)">
                <circle r="46" />
                <circle r="31" strokeDasharray="3 8" />
                <path d="M-16 0h32M0-16v32" stroke="#F5B82E" strokeOpacity=".42" />
              </g>
            </g>
            <g fill="#F5B82E">
              <circle cx="145" cy="201" r="4" fillOpacity=".5" />
              <circle cx="560" cy="320" r="4" fillOpacity=".42" />
              <circle cx="770" cy="345" r="3" fillOpacity=".46" />
              <circle cx="1110" cy="105" r="4" fillOpacity=".48" />
              <circle cx="1280" cy="220" r="3" fillOpacity=".38" />
            </g>
          </svg>
          <div className="about-blueprint__veil absolute inset-0" />
        </div>
      ) : null}
      {individualsPattern ? (
        <div aria-hidden="true" className="individuals-parcel-pattern pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <svg className="individuals-parcel-pattern__art absolute inset-0 h-full w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="individuals-parcel-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F5B82E" stopOpacity=".02" />
                <stop offset=".52" stopColor="#F5B82E" stopOpacity=".42" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity=".04" />
              </linearGradient>
              <linearGradient id="individuals-parcel-blue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9ABBD5" stopOpacity=".02" />
                <stop offset=".5" stopColor="#9ABBD5" stopOpacity=".28" />
                <stop offset="1" stopColor="#9ABBD5" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <g className="individuals-parcel-pattern__routes" strokeLinecap="round">
              <path d="M-80 390 C 160 190 350 470 570 330 S 1010 100 1510 280" stroke="url(#individuals-parcel-gold)" strokeWidth="2" strokeDasharray="5 13" />
              <path d="M-60 155 C 210 300 390 55 650 180 S 1100 410 1500 135" stroke="url(#individuals-parcel-blue)" strokeWidth="1.5" strokeDasharray="3 12" />
              <path d="M180 560 Q 420 300 700 360 T 1280 230" stroke="#A9C4DB" strokeOpacity=".12" strokeWidth="1.2" />
            </g>
            <g className="individuals-parcel-pattern__parcel" stroke="#A9C4DB" strokeOpacity=".28" strokeWidth="1.6" strokeLinejoin="round">
              <path d="m190 185 112-44 116 45-113 48-115-49Z" />
              <path d="M190 185v133l115 52V234M305 370l113-51V186M302 141v93" />
              <path d="m247 163 115 49M247 163v119M362 212v119" stroke="#F5B82E" strokeOpacity=".42" />
              <path d="M273 151v72" stroke="#F5B82E" strokeOpacity=".32" strokeDasharray="4 7" />
              <path d="M160 392h300" stroke="#A9C4DB" strokeOpacity=".12" strokeDasharray="3 10" />
            </g>
            <g stroke="#A9C4DB" strokeOpacity=".22" strokeWidth="1.4">
              <g transform="translate(1080 110)">
                <rect x="0" y="0" width="154" height="190" rx="5" />
                <path d="M24 42h106M24 66h106M24 90h72" />
                <rect x="24" y="120" width="15" height="15" rx="2" stroke="#F5B82E" strokeOpacity=".5" />
                <path d="m28 127 4 4 7-9M51 128h79" stroke="#F5B82E" strokeOpacity=".48" />
                <path d="M24 158h106" strokeDasharray="3 8" />
              </g>
              <g transform="translate(760 330)">
                <circle r="42" />
                <circle r="28" strokeDasharray="3 8" />
                <path d="M-14 0h28M0-14v28" stroke="#F5B82E" strokeOpacity=".45" />
              </g>
            </g>
            <g fill="#F5B82E">
              <circle cx="190" cy="185" r="4" fillOpacity=".5" />
              <circle cx="570" cy="330" r="4" fillOpacity=".42" />
              <circle cx="760" cy="330" r="3" fillOpacity=".5" />
              <circle cx="1080" cy="110" r="4" fillOpacity=".48" />
              <circle cx="1280" cy="230" r="3" fillOpacity=".4" />
            </g>
          </svg>
          <div className="individuals-parcel-pattern__veil absolute inset-0" />
        </div>
      ) : null}
      {contactPattern ? (
        <div aria-hidden="true" className="contact-network-pattern pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <svg className="contact-network-pattern__art absolute inset-0 h-full w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id="contact-network-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F5B82E" stopOpacity=".02" />
                <stop offset=".5" stopColor="#F5B82E" stopOpacity=".4" />
                <stop offset="1" stopColor="#F5B82E" stopOpacity=".03" />
              </linearGradient>
              <linearGradient id="contact-network-blue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9ABBD5" stopOpacity=".02" />
                <stop offset=".5" stopColor="#9ABBD5" stopOpacity=".26" />
                <stop offset="1" stopColor="#9ABBD5" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <g className="contact-network-pattern__routes" strokeLinecap="round">
              <path d="M-70 370 C 170 150 370 470 590 300 S 1030 90 1510 270" stroke="url(#contact-network-gold)" strokeWidth="2" strokeDasharray="5 13" />
              <path d="M-50 160 C 230 320 400 40 670 180 S 1120 420 1510 145" stroke="url(#contact-network-blue)" strokeWidth="1.6" strokeDasharray="3 12" />
              <path d="M170 550 Q 430 280 720 350 T 1280 220" stroke="#A9C4DB" strokeOpacity=".11" strokeWidth="1.2" />
            </g>
            <g stroke="#A9C4DB" strokeOpacity=".3" strokeWidth="1.6" strokeLinejoin="round">
              <g transform="translate(180 170)">
                <rect x="0" y="0" width="170" height="116" rx="12" />
                <path d="m2 10 83 62 83-62" stroke="#F5B82E" strokeOpacity=".5" />
                <path d="M2 106 62 58M168 106 108 58" strokeOpacity=".16" />
              </g>
              <g transform="translate(1080 110)">
                <path d="M0 18a18 18 0 0 1 18-18h110a18 18 0 0 1 18 18v62a18 18 0 0 1-18 18H68l-34 28V98H18A18 18 0 0 1 0 80V18Z" />
                <path d="M32 34h82M32 56h58" stroke="#F5B82E" strokeOpacity=".48" />
              </g>
              <g transform="translate(735 325)">
                <circle cx="0" cy="0" r="43" />
                <circle cx="0" cy="0" r="29" strokeDasharray="3 8" />
                <path d="M-14 0h28M0-14v28" stroke="#F5B82E" strokeOpacity=".45" />
              </g>
              <g transform="translate(510 105)">
                <circle cx="0" cy="0" r="24" />
                <path d="M-9-8c0-4 3-7 7-7h4c4 0 7 3 7 7 0 10-10 20-10 20S-9 2-9-8Z" stroke="#F5B82E" strokeOpacity=".48" />
              </g>
            </g>
            <g fill="#F5B82E">
              <circle cx="180" cy="170" r="4" fillOpacity=".48" />
              <circle cx="510" cy="105" r="3" fillOpacity=".5" />
              <circle cx="590" cy="300" r="4" fillOpacity=".42" />
              <circle cx="735" cy="325" r="3" fillOpacity=".48" />
              <circle cx="1080" cy="110" r="4" fillOpacity=".48" />
              <circle cx="1280" cy="220" r="3" fillOpacity=".4" />
            </g>
          </svg>
          <div className="contact-network-pattern__veil absolute inset-0" />
        </div>
      ) : null}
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