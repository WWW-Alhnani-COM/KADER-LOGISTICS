import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const hero = readFileSync(new URL("../components/HeroSequenceCanvas.tsx", import.meta.url), "utf8");
const audience = readFileSync(new URL("../components/audience-card-deal.tsx", import.meta.url), "utf8");
const services = readFileSync(new URL("../components/services-bento-gallery.tsx", import.meta.url), "utf8");

test("hero sequence includes all 60 frames with zero-based asset paths", () => {
  assert.match(hero, /const FRAME_COUNT = 60;/);
  assert.match(hero, /image\.src = getFramePath\(index\);/);
  assert.match(hero, /pin: stage,/);
  assert.doesNotMatch(hero, /pin: isMobileViewport \?/);
});

test("audience cards bypass scroll entrance transforms on mobile", () => {
  assert.match(audience, /x: reduceMotion \|\| isMobileViewport \? 0 : x/);
  assert.match(audience, /y: reduceMotion \|\| isMobileViewport \? 0 : y/);
  assert.match(audience, /opacity: reduceMotion \|\| isMobileViewport \? 1 : opacity/);
});

test("services cards retain full opacity instead of fading in from 72 percent", () => {
  assert.match(services, /opacity: 1,/);
  assert.doesNotMatch(services, /\[0, 0\.22, 0\.72\], \[0\.72, 1, 1\]/);
});

test("reduced-motion hero remains scroll-driven and pins without extra spacer", () => {
  const reducedMotionBranch = hero.match(/if \(reducedMotion\) \{\n        \/\/ Scroll is a direct user action: keep frame progression available,\n        \/\/ but avoid tweened text movement when reduced motion is requested\.([\s\S]*?)\n      \}/);
  assert.ok(reducedMotionBranch, "reduced-motion branch exists");
  assert.match(reducedMotionBranch[1], /pin: stage,/);
  assert.match(reducedMotionBranch[1], /pinSpacing: false,/);
  assert.match(reducedMotionBranch[1], /updateSequence\(self\.progress\)/);
  assert.match(reducedMotionBranch[1], /updateLanguageVisibility\(self\.progress\)/);
  assert.match(reducedMotionBranch[1], /onRefresh:/);
  assert.match(hero, /className="relative h-\[300svh\] bg-\[#10243A\]"/);
  assert.match(hero, /pinSpacing: false,/);
});

test("reduced-motion preference avoids tweened language transitions", () => {
  const reducedMotionBranch = hero.match(/if \(reducedMotion\) \{\n        \/\/ Scroll is a direct user action: keep frame progression available,\n        \/\/ but avoid tweened text movement when reduced motion is requested\.([\s\S]*?)\n      \}/);
  assert.ok(reducedMotionBranch);
  assert.doesNotMatch(reducedMotionBranch[1], /timeline\.to\(/);
  assert.match(hero, /if \(reducedMotion\) \{[\s\S]*?gsap\.set\(arabicContent/);
});
