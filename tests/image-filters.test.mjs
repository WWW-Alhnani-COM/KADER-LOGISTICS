import test from "node:test";
import assert from "node:assert/strict";
import { getCanvasImageFilter, IMAGE_FILTER_PRESETS } from "../lib/image-filters.ts";

test("original preset disables canvas filters", () => {
  assert.equal(getCanvasImageFilter("original"), "none");
});

test("Retro Vintage returns a warm multi-channel filter", () => {
  const filter = getCanvasImageFilter("retro-vintage", 1);
  assert.match(filter, /sepia\(0\.340\)/);
  assert.match(filter, /saturate\(0\.780\)/);
  assert.match(filter, /hue-rotate\(-7\.00deg\)/);
});

test("intensity zero disables the preset and values are clamped", () => {
  assert.equal(getCanvasImageFilter("retro-vintage", 0), "none");
  assert.equal(
    getCanvasImageFilter("retro-vintage", 2),
    getCanvasImageFilter("retro-vintage", 1),
  );
  assert.equal(
    getCanvasImageFilter("retro-vintage", -1),
    "none",
  );
});

test("all supported presets are exposed for reuse", () => {
  assert.deepEqual(
    IMAGE_FILTER_PRESETS.map(({ name }) => name),
    ["original", "retro-vintage", "cinematic", "classic-bw"],
  );
});
