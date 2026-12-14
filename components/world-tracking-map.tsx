"use client";

import dynamic from "next/dynamic";

const WorldMap = dynamic(() => import("react-svg-worldmap"), {
  ssr: false,
  loading: () => null,
});

export function WorldTrackingMap(): React.JSX.Element {
  return (
    <div className="tracking-world-map pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="tracking-world-map__map absolute inset-0 flex items-center justify-center">
        <WorldMap
          data={[]}
          size={1200}
          projection="equalEarth"
          color="#F5B82E"
          backgroundColor="transparent"
          borderColor="rgba(16, 36, 58, 0.72)"
          strokeOpacity="0.72"
          frame={false}
          styleFunction={() => ({
            fill: "rgba(245, 184, 46, 0.24)",
            fillOpacity: 1,
            stroke: "rgba(16, 36, 58, 0.72)",
            strokeWidth: 0.7,
            strokeOpacity: 0.82,
          })}
          title="NAWQIL global world map"
        />
      </div>
      <div className="tracking-world-map__veil absolute inset-0" />
      <a
        className="tracking-world-map__credit pointer-events-auto absolute bottom-5 right-6 z-10 text-[10px] tracking-wide text-slate-300/45 transition-colors hover:text-kader-yellow/80 sm:right-10"
        href="https://github.com/yanivam/react-svg-worldmap"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
      >
        World map by react-svg-worldmap
      </a>
    </div>
  );
}
