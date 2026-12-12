export type ImageFilterName = "original" | "retro-vintage" | "cinematic" | "classic-bw";

export interface ImageFilterOptions {
  /** Preset to apply. "original" disables all image processing. */
  filter: ImageFilterName;
  /** Blend strength from 0 (original) to 1 (full preset). */
  intensity?: number;
}

interface FilterProfile {
  brightness: number;
  contrast: number;
  saturation: number;
  sepia: number;
  grayscale: number;
  hue: number;
}

const FILTER_PROFILES: Record<Exclude<ImageFilterName, "original">, FilterProfile> = {
  "retro-vintage": {
    brightness: 1.045,
    contrast: 1.085,
    saturation: 0.78,
    sepia: 0.34,
    grayscale: 0,
    hue: -7,
  },
  cinematic: {
    brightness: 0.97,
    contrast: 1.16,
    saturation: 0.88,
    sepia: 0.04,
    grayscale: 0,
    hue: -3,
  },
  "classic-bw": {
    brightness: 1.02,
    contrast: 1.12,
    saturation: 1,
    sepia: 0,
    grayscale: 1,
    hue: 0,
  },
};

function clampIntensity(intensity: number): number {
  if (!Number.isFinite(intensity)) return 1;
  return Math.min(1, Math.max(0, intensity));
}

/**
 * Returns a native Canvas 2D filter string. No pixel buffers or extra
 * dependencies are required, so the filter is evaluated during drawImage.
 */
export function getCanvasImageFilter(
  filter: ImageFilterName,
  intensity = 1,
): string {
  if (filter === "original") return "none";

  const strength = clampIntensity(intensity);
  if (strength === 0) return "none";

  const profile = FILTER_PROFILES[filter];
  const interpolate = (target: number): number => 1 + (target - 1) * strength;
  const amount = (target: number): number => target * strength;

  return [
    `brightness(${interpolate(profile.brightness).toFixed(3)})`,
    `contrast(${interpolate(profile.contrast).toFixed(3)})`,
    `saturate(${interpolate(profile.saturation).toFixed(3)})`,
    `sepia(${amount(profile.sepia).toFixed(3)})`,
    `grayscale(${amount(profile.grayscale).toFixed(3)})`,
    `hue-rotate(${(profile.hue * strength).toFixed(2)}deg)`,
  ].join(" ");
}

export const IMAGE_FILTER_PRESETS: ReadonlyArray<{
  name: ImageFilterName;
  label: string;
}> = [
  { name: "original", label: "Original" },
  { name: "retro-vintage", label: "Retro Vintage" },
  { name: "cinematic", label: "Cinematic" },
  { name: "classic-bw", label: "Classic B&W" },
];
