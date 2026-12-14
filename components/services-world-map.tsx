"use client";

import dynamic from "next/dynamic";
import { useId } from "react";

const WorldMap = dynamic(() => import("react-svg-worldmap"), {
  ssr: false,
  loading: () => null,
});

interface ServicesWorldMapProps {
  variant?: "light" | "dark";
}

export function ServicesWorldMap({ variant = "light" }: ServicesWorldMapProps): React.JSX.Element {
  const isDark = variant === "dark";
  const idPrefix = useId().replace(/:/g, "");
  return (
    <div
      aria-hidden="true"
      className={`services-world-map services-world-map--${variant} pointer-events-none absolute inset-0 z-0 overflow-hidden`}
    >
      <div className="services-world-map__map absolute inset-0 flex items-center justify-center">
        <WorldMap
          data={[]}
          size={1280}
          color="#F5B82E"
          backgroundColor="transparent"
          borderColor={isDark ? "rgba(169, 196, 219, 0.28)" : "rgba(16, 36, 58, 0.18)"}
          strokeOpacity={0.7}
          frame={false}
          styleFunction={() => ({
            fill: isDark ? "rgba(245, 184, 46, 0.16)" : "rgba(16, 36, 58, 0.075)",
            fillOpacity: 1,
            stroke: isDark ? "rgba(169, 196, 219, 0.3)" : "rgba(16, 36, 58, 0.18)",
            strokeWidth: 0.65,
            strokeOpacity: 0.8,
          })}
          title="Decorative global logistics map"
        />
      </div>
      <svg className="services-world-map__routes absolute inset-0 h-full w-full" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id={`services-map-route-gold-${idPrefix}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F5B82E" stopOpacity="0.02" />
            <stop offset="0.48" stopColor="#F5B82E" stopOpacity={isDark ? "0.78" : "0.68"} />
            <stop offset="1" stopColor="#F5B82E" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`services-map-route-blue-${idPrefix}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={isDark ? "#A9C4DB" : "#183B5B"} stopOpacity="0.02" />
            <stop offset="0.5" stopColor={isDark ? "#A9C4DB" : "#183B5B"} stopOpacity="0.34" />
            <stop offset="1" stopColor={isDark ? "#A9C4DB" : "#183B5B"} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <g className="services-world-map__route-flow" strokeLinecap="round">
          <path d="M115 205 C 245 45, 390 60, 520 210 S 790 390, 930 220 S 1190 90, 1335 190" stroke={`url(#services-map-route-gold-${idPrefix})`} strokeWidth="2.2" strokeDasharray="5 12" />
          <path d="M190 365 C 360 245, 510 285, 650 355 S 930 430, 1085 285 S 1250 230, 1380 315" stroke={`url(#services-map-route-blue-${idPrefix})`} strokeWidth="1.7" strokeDasharray="3 11" />
          <path d="M365 115 Q 560 10 735 175 T 1115 160" stroke={`url(#services-map-route-gold-${idPrefix})`} strokeWidth="1.4" strokeDasharray="4 13" />
        </g>
        <g className="services-world-map__nodes">
          {[[115,205],[520,210],[650,355],[930,220],[1085,285],[1335,190],[735,175]].map(([cx,cy], index) => (
            <g key={index}>
              <circle cx={cx} cy={cy} r="7" fill="#F5B82E" fillOpacity="0.09" />
              <circle cx={cx} cy={cy} r="2.7" fill="#F5B82E" fillOpacity={isDark ? "0.9" : "0.82"} />
            </g>
          ))}
        </g>
        <circle r="4" fill="#F5B82E" className="services-world-map__traveler">
          <animateMotion dur="18s" repeatCount="indefinite" path="M115 205 C 245 45, 390 60, 520 210 S 790 390, 930 220 S 1190 90, 1335 190" />
        </circle>
      </svg>
      <div className="services-world-map__veil absolute inset-0" />
    </div>
  );
}
