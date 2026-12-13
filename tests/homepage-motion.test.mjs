import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const hero = readFileSync(new URL("../components/HeroSequenceCanvas.tsx", import.meta.url), "utf8");
const audience = readFileSync(new URL("../components/audience-card-deal.tsx", import.meta.url), "utf8");
const services = readFileSync(new URL("../components/services-bento-gallery.tsx", import.meta.url), "utf8");
const header = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8");
const appIcon = readFileSync(new URL("../app/icon.png", import.meta.url));
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const footer = readFileSync(new URL("../components/site-footer.tsx", import.meta.url), "utf8");

test("header retains the NAWQIL brand mark without a quote CTA, and hero has no corner HUD", () => {
  assert.ok(header.includes('src="/sequence/Logo.png"'));
  assert.ok(header.includes('className="hidden leading-tight sm:block"'));
  assert.match(footer, /src="\/sequence\/Logo\.png"/);
  assert.deepEqual(appIcon.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.match(layout, /metadataBase: new URL\(siteUrl\)/);
  assert.match(layout, /openGraph:[\s\S]*?images:[\s\S]*?\/sequence\/Sh\.jpg/);
  assert.match(layout, /twitter:[\s\S]*?images: \["\/sequence\/Sh\.jpg"\]/);
  assert.match(footer, /نواقل الإمداد/);
  assert.match(footer, /NAWQIL LOGISTICS/);
  assert.match(layout, /نواقل الإمداد \| NAWQIL LOGISTICS/);
  assert.doesNotMatch(layout, /KADER|كادر/);
  assert.match(header, /aria-label=\{t\(locale, "نواقل الإمداد - الرئيسية"\)\}/);
  assert.doesNotMatch(header, /اطلب عرض سعر|عرض سعر/);
  const menuButtonIndex = header.indexOf('<button');
  const desktopNavIndex = header.indexOf('<nav aria-label={t(locale, "التنقل الرئيسي")}');
  const logoLinkIndex = header.indexOf('<Link aria-label={t(locale, "نواقل الإمداد - الرئيسية")}');
  assert.ok(menuButtonIndex >= 0 && menuButtonIndex < desktopNavIndex, "menu button precedes desktop navigation");
  assert.ok(desktopNavIndex >= 0 && desktopNavIndex < logoLinkIndex, "desktop navigation precedes NAWQIL logo");
  assert.ok(header.includes("container-shell flex min-h-[5rem] items-center justify-between"), "header distributes items across opposite edges");
  assert.doesNotMatch(hero, /K \/ LOGISTICS|01—60|hudPosition/);
});

test("hero sequence includes all 60 frames with zero-based asset paths", () => {
  assert.match(hero, /const FRAME_COUNT = 60;/);
  assert.match(hero, /image\.src = getFramePath\(index\);/);
  assert.match(hero, /className="sticky top-0 h-\[100svh\] w-full overflow-hidden bg-\[#10243A\]"/);
  assert.match(hero, /className="relative h-\[300svh\] bg-\[#10243A\]"/);
  assert.doesNotMatch(hero, /pin:\s*stage/);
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

test("both motion modes map the hero section scroll progress to the sequence", () => {
  const reducedMotionBranch = hero.match(/if \(reducedMotion\) \{\n        \/\/ Keep scroll-driven frame updates, but do not pin or tween the stage\/text\.([\s\S]*?)\n      \}/);
  assert.ok(reducedMotionBranch, "reduced-motion branch exists");
  assert.match(reducedMotionBranch[1], /updateSequence\(self\.progress\)/);
  assert.match(reducedMotionBranch[1], /updateLanguageVisibility\(\)/);
  assert.match(reducedMotionBranch[1], /onRefresh:/);
  assert.doesNotMatch(reducedMotionBranch[1], /timeline\.to\(/);

  const normalScrollTrigger = hero.match(/const timeline = gsap\.timeline\(\{\s*scrollTrigger:\s*\{([\s\S]*?)\},\s*\}\);/);
  assert.ok(normalScrollTrigger, "normal-motion ScrollTrigger exists");
  assert.match(normalScrollTrigger[1], /trigger: section/);
  assert.match(normalScrollTrigger[1], /start: "top top"/);
  assert.match(normalScrollTrigger[1], /end: "bottom bottom"/);
  assert.match(normalScrollTrigger[1], /scrub: 0\.65/);
  assert.doesNotMatch(normalScrollTrigger[1], /pin:/);
});

test("reduced-motion preference avoids tweened language transitions", () => {
  const reducedMotionBranch = hero.match(/if \(reducedMotion\) \{\n        \/\/ Keep scroll-driven frame updates, but do not pin or tween the stage\/text\.([\s\S]*?)\n      \}/);
  assert.ok(reducedMotionBranch);
  assert.doesNotMatch(reducedMotionBranch[1], /timeline\.to\(/);
  assert.match(hero, /if \(reducedMotion\) \{[\s\S]*?gsap\.set\(arabicContent/);
});


test("floating contact launcher exposes WhatsApp, phone, and email actions", () => {
  const contact = readFileSync(new URL("../components/floating-contact-button.tsx", import.meta.url), "utf8");
  assert.match(contact, /https:\/\/wa\.me\/966554605420/);
  assert.match(contact, /tel:\+966562283211/);
  assert.match(contact, /mailto:info@nwaqil\.com/);
  assert.match(contact, /aria-expanded=\{isOpen\}/);
  assert.match(contact, /setIsOpen\(\(open\) => !open\)/);
});

test("mobile header hides the brand text while retaining the logo image", () => {
  assert.ok(header.includes('src="/sequence/Logo.png"'));
  assert.ok(header.includes('className="hidden leading-tight sm:block"'));
});


test("hero language remains fixed to the selected locale while scrolling", () => {
  assert.match(hero, /const englishIsActive = locale === "en";/);
  assert.doesNotMatch(hero, /progress >= 0\.47|progress < 0\.47/);
});


test("English is the default locale unless Arabic was explicitly selected", () => {
  const i18n = readFileSync(new URL("../lib/i18n.ts", import.meta.url), "utf8");
  assert.match(i18n, /store\.get\("nawqil-locale"\)\?\.value === "ar" \? "ar" : "en"/);
});

test("floating contact actions are vertical, transparent and pinned independently of RTL", () => {
  const contact = readFileSync(new URL("../components/floating-contact-button.tsx", import.meta.url), "utf8");
  assert.match(contact, /fixed bottom-5 right-5/);
  assert.match(contact, /dir="ltr" className="fixed/);
  assert.match(contact, /flex-col items-center gap-3 bg-transparent p-0/);
  assert.doesNotMatch(contact, /min-w-56|bg-white p-3|rotate-45/);
  assert.match(contact, /bg-kader-yellow text-kader-navy/);
});

test("header uses the brand navy surface after the homepage hero", () => {
  assert.match(header, /bg-kader-navy\/95/);
  assert.match(header, /text-white\/80 hover:text-kader-yellow/);
  assert.match(header, /bg-kader-navy px-4 py-3 text-white/);
});

test("service cards include dedicated sea, air and land freight icons", () => {
  assert.match(services, /slug === "sea-freight"/);
  assert.match(services, /slug === "air-freight"/);
  assert.match(services, /slug === "land-freight"/);
  assert.match(services, /<FreightServiceIcon slug=\{service\.slug\} \/>/);
});

test("contact page presents WhatsApp, phone, email and quote actions in a responsive layout", () => {
  const contactPage = readFileSync(new URL("../app/contact/page.tsx", import.meta.url), "utf8");
  assert.match(contactPage, /https:\/\/wa\.me\/966554605420/);
  assert.match(contactPage, /tel:\+966562283211/);
  assert.match(contactPage, /mailto:info@nwaqil\.com/);
  assert.match(contactPage, /href="\/quote"/);
  assert.match(contactPage, /lg:grid-cols/);
});
