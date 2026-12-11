"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Point {
  x: number;
  y: number;
}

function drawPolygon(
  context: CanvasRenderingContext2D,
  points: Point[],
  fill: string,
  stroke?: string,
): void {
  const first = points[0];
  if (!first) return;
  context.beginPath();
  context.moveTo(first.x, first.y);
  for (const point of points.slice(1)) context.lineTo(point.x, point.y);
  context.closePath();
  context.fillStyle = fill;
  context.fill();
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = 1;
    context.stroke();
  }
}

function drawShip(context: CanvasRenderingContext2D, x: number, y: number, scale: number, rotation: number): void {
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.scale(scale, scale);
  drawPolygon(context, [{x:-210,y:8},{x:190,y:8},{x:148,y:55},{x:-170,y:55}], "#10243a", "#7890a5");
  drawPolygon(context, [{x:-210,y:8},{x:-170,y:55},{x:-183,y:31}], "#f5b82e");
  drawPolygon(context, [{x:-175,y:-5},{x:145,y:-5},{x:170,y:8},{x:-190,y:8}], "#dce5ed", "#8fa4b7");
  const colors = ["#31516b", "#46647b", "#233f58", "#58758a"];
  for (let row = 0; row < 2; row += 1) {
    for (let column = 0; column < 7; column += 1) {
      const cx = -155 + column * 45 + row * 7;
      const cy = -42 + row * 36;
      drawPolygon(context, [{x:cx,y:cy},{x:cx+37,y:cy-2},{x:cx+37,y:cy+30},{x:cx,y:cy+32}], colors[(column + row) % colors.length] ?? "#31516b", "#90a4b5");
      context.strokeStyle = "rgba(255,255,255,.18)";
      context.beginPath();
      context.moveTo(cx + 5, cy + 3);
      context.lineTo(cx + 5, cy + 28);
      context.stroke();
    }
  }
  drawPolygon(context, [{x:-90,y:-53},{x:-48,y:-53},{x:-48,y:-5},{x:-90,y:-5}], "#f5b82e");
  drawPolygon(context, [{x:-48,y:-53},{x:-38,y:-48},{x:-38,y:-5},{x:-48,y:-5}], "#c88d17");
  context.restore();
}

function drawAircraft(context: CanvasRenderingContext2D, x: number, y: number, scale: number, rotation: number): void {
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.scale(scale, scale);
  drawPolygon(context, [{x:-155,y:-7},{x:130,y:-7},{x:165,y:0},{x:130,y:9},{x:-155,y:9}], "#eaf0f5", "#8ea3b5");
  drawPolygon(context, [{x:-18,y:-5},{x:38,y:-5},{x:88,y:-70},{x:58,y:-70},{x:-32,y:-5}], "#cbd7e1", "#91a6b8");
  drawPolygon(context, [{x:-15,y:5},{x:45,y:5},{x:84,y:57},{x:55,y:57},{x:-35,y:5}], "#b7c6d3", "#91a6b8");
  drawPolygon(context, [{x:-122,y:-7},{x:-94,y:-7},{x:-122,y:-43},{x:-139,y:-43}], "#d7e0e8");
  drawPolygon(context, [{x:-122,y:7},{x:-94,y:7},{x:-122,y:39},{x:-139,y:39}], "#d7e0e8");
  drawPolygon(context, [{x:130,y:-7},{x:160,y:0},{x:130,y:9}], "#f5b82e");
  context.restore();
}

function drawTruck(context: CanvasRenderingContext2D, x: number, y: number, scale: number, rotation: number): void {
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.scale(scale, scale);
  drawPolygon(context, [{x:-105,y:-42},{x:38,y:-42},{x:38,y:25},{x:-105,y:25}], "#31516b", "#9aafbf");
  drawPolygon(context, [{x:38,y:-28},{x:82,y:-28},{x:110,y:4},{x:110,y:25},{x:38,y:25}], "#f5b82e", "#c58e20");
  drawPolygon(context, [{x:65,y:-20},{x:81,y:-20},{x:98,y:1},{x:65,y:1}], "#183b5b");
  drawPolygon(context, [{x:-95,y:-31},{x:28,y:-31},{x:28,y:-24},{x:-95,y:-24}], "rgba(255,255,255,.22)");
  for (const wheelX of [-66, 67]) {
    context.beginPath();
    context.arc(wheelX, 27, 14, 0, Math.PI * 2);
    context.fillStyle = "#0b1724";
    context.fill();
    context.strokeStyle = "#8fa4b7";
    context.stroke();
    context.beginPath();
    context.arc(wheelX, 27, 5, 0, Math.PI * 2);
    context.fillStyle = "#aebdca";
    context.fill();
  }
  context.restore();
}

function paintScene(canvas: HTMLCanvasElement, progress: number): void {
  const context = canvas.getContext("2d");
  if (!context) return;
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(bounds.width * ratio));
  const height = Math.max(1, Math.round(bounds.height * ratio));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const w = bounds.width;
  const h = bounds.height;
  context.clearRect(0, 0, w, h);

  const background = context.createLinearGradient(0, 0, w, h);
  background.addColorStop(0, "#10243a");
  background.addColorStop(0.56, "#183b5b");
  background.addColorStop(1, "#0a1b2b");
  context.fillStyle = background;
  context.fillRect(0, 0, w, h);

  context.save();
  context.globalAlpha = 0.16;
  context.strokeStyle = "#b8c8d5";
  context.lineWidth = 0.7;
  const gridStep = w < 700 ? 34 : 52;
  for (let gx = 0; gx < w; gx += gridStep) {
    context.beginPath();
    context.moveTo(gx, 0);
    context.lineTo(gx + (progress - 0.5) * 90, h);
    context.stroke();
  }
  for (let gy = 0; gy < h; gy += gridStep) {
    context.beginPath();
    context.moveTo(0, gy);
    context.lineTo(w, gy);
    context.stroke();
  }
  context.restore();

  const mobile = w < 700;
  const scale = mobile ? Math.min(w / 540, h / 740) * 0.8 : Math.min(w / 1200, h / 820) * 1.05;
  const travel = progress * (mobile ? 110 : 190);
  const orbit = Math.sin(progress * Math.PI * 2);
  const centerX = mobile ? w * 0.53 : w * 0.61;
  const centerY = mobile ? h * 0.62 : h * 0.59;

  context.save();
  context.globalAlpha = 0.2;
  context.strokeStyle = "#f5b82e";
  context.lineWidth = 1;
  context.beginPath();
  context.ellipse(centerX, centerY + 20, 260 * scale, 112 * scale, -0.14, 0, Math.PI * 2);
  context.stroke();
  context.restore();

  drawShip(context, centerX + travel * 0.28, centerY + 58 * scale - travel * 0.12, scale * (0.82 + progress * 0.18), orbit * 0.08);
  drawAircraft(context, centerX - 12 * scale - travel * 0.72, centerY - 128 * scale + travel * 0.34, scale * (0.62 + progress * 0.14), -0.08 + progress * 0.1);
  drawTruck(context, centerX + 205 * scale - travel * 0.28, centerY + 150 * scale + travel * 0.2, scale * 0.74, -0.04 + progress * 0.08);

  context.save();
  context.globalAlpha = 0.65;
  context.strokeStyle = "#f5b82e";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(w * 0.08, h * 0.84);
  context.lineTo(w * 0.92, h * 0.84);
  context.stroke();
  context.restore();
}

export function LogisticsScrollHero(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const depthRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: reducedMotion ? 0.42 : 0 };

    const render = (): void => {
      paintScene(canvas, state.progress);
      if (progressRef.current) progressRef.current.textContent = String(Math.round(state.progress * 100)).padStart(2, "0");
      if (depthRef.current) depthRef.current.textContent = (1 + state.progress * 8.6).toFixed(1);
    };

    const resizeObserver = new ResizeObserver(render);
    resizeObserver.observe(stage);
    render();

    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.to(state, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            pin: stage,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              state.progress = self.progress;
              render();
            },
          },
        });
      }
    }, section);

    return () => {
      resizeObserver.disconnect();
      context.revert();
    };
  }, []);

  return (
    <section aria-label="مشهد كادر للخدمات اللوجستية" className="kader-scroll-hero" ref={sectionRef}>
      <div className="kader-hero-stage" ref={stageRef}>
        <canvas aria-hidden="true" className="kader-hero-canvas" ref={canvasRef} />
        <div aria-hidden="true" className="kader-hero-vignette" />
        <div className="kader-hero-content container-shell">
          <div className="kader-hero-copy">
            <p className="kader-hero-kicker"><span /> كادر للخدمات اللوجستية</p>
            <h1>مسارات تربط<br /><span>العالم بأعمالك.</span></h1>
            <p className="kader-hero-description">من البحر إلى الجو والبر، ندرس احتياج شحنتك ونساعدك على اختيار مسار النقل المناسب.</p>
            <div className="kader-hero-actions">
              <Link className="kader-hero-primary" href="/quote">اطلب عرض سعر</Link>
              <Link className="kader-hero-secondary" href="/services">استكشف خدماتنا</Link>
            </div>
          </div>
          <div className="kader-hero-hud" aria-label="مؤشرات حركة المشهد">
            <div><span>SCENE PROGRESS</span><strong><span ref={progressRef}>00</span><small>%</small></strong></div>
            <div><span>DEPTH LAYER</span><strong ref={depthRef}>1.0</strong></div>
            <div className="kader-hud-line"><span>SEA / AIR / LAND</span><i /></div>
          </div>
          <div className="kader-hero-scroll" aria-hidden="true"><span>مرّر لاستكشاف المشهد</span><i /></div>
          <div className="kader-hero-index" aria-hidden="true">K / LOGISTICS <span>—</span> 01</div>
        </div>
      </div>
    </section>
  );
}
