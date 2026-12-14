"use client";

import { useEffect, useRef } from "react";

let mappoScriptPromise: Promise<void> | null = null;

function loadMappo(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.customElements.get("mappo-world")) return Promise.resolve();

  if (!mappoScriptPromise) {
    mappoScriptPromise = new Promise<void>((resolve, reject) => {
      // A previous client render may have left behind a failed or incomplete loader.
      // Retry it rather than waiting on a load event that may already have fired.
      document
        .querySelector<HTMLScriptElement>('script[data-mappo-loader="true"]')
        ?.remove();

      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://unpkg.com/mappo@0.7.0/dist/all.js";
      script.dataset.mappoLoader = "true";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Mappo.js failed to load"));
      document.head.appendChild(script);
    }).then(async () => {
      await window.customElements.whenDefined("mappo-world");
    }).catch((error: unknown) => {
      mappoScriptPromise = null;
      throw error;
    });
  }

  return mappoScriptPromise;
}

export function WorldTrackingMap(): React.JSX.Element {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let map: HTMLElement | null = null;

    void loadMappo()
      .then(() => {
        if (cancelled) return;

        map = document.createElement("mappo-world");
        const attributes: Record<string, string> = {
          mode: "flat",
          cols: "140",
          figure: "dots",
          "figure-source": "vector",
          "figure-color": "#F5B82E",
          "figure-stroke": "rgba(16, 36, 58, 0.45)",
          "dot-size": "0.58",
          "ground-color": "none",
          background: "none",
          borders: "true",
          animation: "wave",
          "animation-period": "11",
          "animation-height": "0.32",
          "animation-width": "0.18",
          interactive: "false",
          "reduced-motion": "true",
        };

        Object.entries(attributes).forEach(([name, value]) => map?.setAttribute(name, value));
        map.setAttribute("aria-label", "Animated dotted world map");
        map.style.display = "block";
        map.style.width = "100%";
        map.style.height = "100%";
        host.appendChild(map);
      })
      .catch(() => {
        if (!cancelled) host.dataset.mapUnavailable = "true";
      });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="tracking-world-map pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div ref={hostRef} className="tracking-world-map__canvas absolute inset-0" aria-hidden="true" />
      <div className="tracking-world-map__veil absolute inset-0" aria-hidden="true" />
      <a
        className="tracking-world-map__credit pointer-events-auto absolute bottom-5 right-6 z-10 text-[10px] tracking-wide text-slate-300/45 transition-colors hover:text-kader-yellow/80 sm:right-10"
        href="https://mappojs.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        World maps and globes by Mappo.js
      </a>
    </div>
  );
}
