import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { SERVICE_IMAGES } from "../lib/service-images.ts";

test("every logistics service has its own matching local image", () => {
  assert.deepEqual(Object.keys(SERVICE_IMAGES).sort(), [
    "air-freight",
    "customs-clearance",
    "land-freight",
    "local-shipping",
    "logistics-solutions",
    "sea-freight",
  ]);
});

test("all mapped service image assets exist in public", () => {
  for (const [slug, imagePath] of Object.entries(SERVICE_IMAGES)) {
    assert.ok(
      existsSync(resolve(process.cwd(), "public", imagePath.replace(/^\\//, ""))),
      `Missing local image for ${slug}: ${imagePath}`,
    );
  }
});

test("service gallery uses slug-based image mapping, not index rotation", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(
    resolve(process.cwd(), "components/services-bento-gallery.tsx"),
    "utf8",
  );
  assert.match(source, /SERVICE_IMAGES\\[service\\.slug\\]/);
  assert.doesNotMatch(source, /SERVICE_IMAGES\\[index % SERVICE_IMAGES\\.length\\]/);
});
