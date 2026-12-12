# Hero image filters

The reusable filter utility lives in `lib/image-filters.ts`. It exposes:

- `ImageFilterName`: the supported preset names.
- `getCanvasImageFilter(filter, intensity)`: creates a native Canvas 2D filter string.
- `IMAGE_FILTER_PRESETS`: labels suitable for a future settings control.

## Apply a filter

```ts
import { getCanvasImageFilter } from "@/lib/image-filters";

context.filter = getCanvasImageFilter("retro-vintage", 0.82);
context.drawImage(image, x, y, width, height);
context.filter = "none";
```

Intensity is clamped to the range 0–1. Use `"original"` or intensity `0` to disable the effect. The current hero uses Retro Vintage at 82% strength. The filter is set only around `drawImage`, so the canvas background, HTML headings, buttons, and gradient overlays are not color-graded.

## Add another preset

Add a new name to `ImageFilterName`, define its numeric profile in `FILTER_PROFILES`, and add its display label to `IMAGE_FILTER_PRESETS`. The renderer and hero integration do not need to change.

The implementation uses the browser's Canvas 2D `filter` property; it does not rewrite source images, allocate per-pixel buffers, or add a runtime dependency.
