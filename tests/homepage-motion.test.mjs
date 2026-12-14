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
  assert.ok(header.includes('className="hidden leading-tight xl:block"'));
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
  const logoLinkIndex = header.indexOf('<Link');
  const desktopNavIndex = header.indexOf('<nav aria-label={t(locale, "التنقل الرئيسي")}');
  const menuButtonIndex = header.indexOf('<button');
  assert.ok(logoLinkIndex >= 0 && desktopNavIndex > logoLinkIndex, "brand mark precedes desktop navigation");
  assert.ok(menuButtonIndex > desktopNavIndex, "mobile menu control follows desktop navigation in source order");
  assert.ok(header.includes("rounded-full border border-white/20 bg-[#10243A]/60"), "mobile header uses a frosted floating pill");
  assert.match(header, /xl:bg-\[#10243A\]\/\[0\.78\] xl:backdrop-blur-2xl/, "desktop header switches to a readable frosted-glass surface after leaving the hero");
  assert.match(header, /xl:bg-transparent xl:backdrop-blur-0/, "desktop header remains unchanged and transparent over the hero");
  assert.ok(header.includes("size-11 shrink-0 place-items-center rounded-full bg-white"), "mobile menu control is a solid white circle");
  assert.doesNotMatch(header, /LanguageSwitcher/);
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
  assert.match(contact, /window\.addEventListener\("scroll", handleScroll, \{ passive: true \}\)/);
  assert.match(contact, /repeat: Infinity/);
  assert.match(contact, /if \(reduceMotion\) return/);
  assert.match(contact, /rgba\(245,184,46,0\.58\)/);
  assert.match(contact, /scale: \[1, 1\.06, 1\]/);
});

test("mobile header hides the brand text while retaining the logo image", () => {
  assert.ok(header.includes('src="/sequence/Logo.png"'));
  assert.ok(header.includes('className="hidden leading-tight xl:block"'));
});


test("hero language remains fixed to the selected locale while scrolling", () => {
  assert.match(hero, /const englishIsActive = locale === "en";/);
  assert.doesNotMatch(hero, /progress >= 0\.47|progress < 0\.47/);
});


test("accreditations section follows audience paths with square responsive cards and bilingual labels", () => {
  const accreditations = readFileSync(new URL("../components/accreditations-section.tsx", import.meta.url), "utf8");
  const homepage = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  const messages = readFileSync(new URL("../lib/messages.ts", import.meta.url), "utf8");
  const assets = ["zatca.png", "fasah.png", "saber-saso.png", "sfda.png", "mawani.png", "gaca.png", "tga.png", "sar.png", "nidlp.png"];
  assert.ok(homepage.indexOf("<AudienceCardDeal") < homepage.indexOf("<AccreditationsSection"));
  assert.match(accreditations, /aspect-square/);
  assert.match(accreditations, /grid-cols-2[\s\S]*?sm:grid-cols-3[\s\S]*?xl:grid-cols-4/);
  assert.ok(accreditations.includes("initial={false}"));
  assert.equal(accreditations.split("initial={false}").length - 1, 2, "section and group headings remain visible before scroll animations");
  assert.doesNotMatch(accreditations, /opacity: 0, y: (18|20)/);
  assert.match(accreditations, /border border-slate-100 bg-white/);
  assert.doesNotMatch(accreditations, /bg-\[#E8EDF3\]/);
  assert.match(accreditations, /whileInView/);
  assert.match(accreditations, /initial=\{reduceMotion \? false : \{ opacity: 1, y: 14, scale: 0\.99 \}\}/);
  assert.match(accreditations, /viewport=\{\{ once: true, amount: 0\.05 \}\}/);
  assert.match(accreditations, /min-h-\[176px\]/);
  assert.match(accreditations, /useReducedMotion/);
  assert.doesNotMatch(accreditations, /<Link|<button/);
  for (const asset of assets) {
    assert.ok(accreditations.includes(`/sequence/${asset}`), `section references ${asset}`);
    assert.doesNotThrow(() => readFileSync(new URL(`../public/sequence/${asset}`, import.meta.url)));
  }
  for (const phrase of ["Accreditations", "Authorities and platforms relevant to our operations", "Customs, conformity and ports", "Transport and logistics"]) {
    assert.ok(messages.includes(phrase), `English translation exists: ${phrase}`);
  }
});


test("Choose Your Path includes subtle animated air, sea, and land logistics routes", () => {
  const styles = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(audience, /className="logistics-motion pointer-events-none absolute inset-0 z-0 overflow-hidden"/);
  assert.match(audience, /id="logistics-route-air"/);
  assert.match(audience, /id="logistics-route-sea"/);
  assert.match(audience, /id="logistics-route-land"/);
  assert.equal((audience.match(/<animateMotion/g) || []).length, 3);
  assert.match(audience, /aria-hidden="true"[\s\S]*?className="logistics-motion/);
  assert.match(styles, /\.logistics-motion \{[\s\S]*?opacity: \.72/);
  assert.match(styles, /@media \(max-width: 640px\)[\s\S]*?\.logistics-motion \{ opacity: \.38; \}/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.logistics-route \{ animation: none !important/);
  assert.match(styles, /\.logistics-motion-node \{ display: none; \}/);
  assert.match(audience, /className="container-shell relative z-10/);
  assert.match(audience, /اختر مسارك/);
  assert.match(audience, /خدمات مصممة لاحتياجك/);
  assert.match(audience, /سواء كانت شحنتك شخصية أو مرتبطة بأعمالك، ابدأ من المسار المناسب لك\./);
});


test("services page intro uses the shared animated global world map without changing copy", () => {
  const intro = readFileSync(new URL("../components/page-intro.tsx", import.meta.url), "utf8");
  const servicesPage = readFileSync(new URL("../app/services/page.tsx", import.meta.url), "utf8");
  const map = readFileSync(new URL("../components/services-world-map.tsx", import.meta.url), "utf8");
  const gallery = readFileSync(new URL("../components/services-bento-gallery.tsx", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(servicesPage, /servicesWorldMap/);
  assert.match(intro, /servicesWorldMap\?: boolean/);
  assert.match(intro, /<ServicesWorldMap variant="dark" \/>/);
  assert.match(map, /react-svg-worldmap/);
  assert.match(map, /services-world-map__route-flow/);
  assert.match(map, /<animateMotion/);
  assert.match(gallery, /<ServicesWorldMap variant="light" \/>/);
  assert.match(styles, /\.services-world-map__route-flow/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.services-world-map__traveler \{ display: none; \}/);
});

test("all-services cards render visibly before viewport animations are observed", () => {
  assert.match(services, /<motion\.article\s+initial=\{false\}/);
  assert.match(services, /whileInView=\{compact \|\| reduceMotion \? undefined : \{ opacity: 1, y: 0 \}\}/);
});


test("accreditations section includes a restrained animated SVG pattern without replacing authority logos", () => {
  const accreditations = readFileSync(new URL("../components/accreditations-section.tsx", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(accreditations, /accreditations-pattern__art/);
  assert.match(accreditations, /accreditation-gold/);
  assert.match(accreditations, /accreditation-blue/);
  assert.match(accreditations, /accreditations-pattern__routes/);
  assert.match(styles, /\.accreditations-pattern__routes[\s\S]*?animation: accreditations-routes-flow/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.accreditations-pattern__art,[\s\S]*?animation: none !important/);
  for (const logo of ["zatca.png", "fasah.png", "saber-saso.png", "sfda.png", "mawani.png", "gaca.png", "tga.png", "sar.png", "nidlp.png"]) {
    assert.ok(accreditations.includes(`/sequence/${logo}`), `existing accreditation logo remains: ${logo}`);
  }
});
