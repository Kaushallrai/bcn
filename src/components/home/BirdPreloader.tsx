"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import {
  BIRD_FLIGHTS,
  drawBirdByPOV,
  drawHoveringHummingbird,
  evalCubicBezier3D,
  evalCubicBezierTangent3D,
} from "./birdCanvasRenderer";

gsap.registerPlugin(useGSAP);

export const PRELOADER_REVEAL_EVENT = "bcn:preloader-reveal";

// Persists across client-side SPA navigations; resets on full page load/refresh.
let hasPlayedThisLoad = false;

export function isPreloaderActive(): boolean {
  if (typeof window === "undefined" || hasPlayedThisLoad) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return Boolean(document.querySelector("[data-bird-preloader]"));
}

const FOCAL_LENGTH = 540;

// Hummingbird zip-stop-zip-stop choreography (offsets relative to viewport center, normalized to 1440x900)
// Goes: Enter -> Left -> Right-Top -> Bottom -> Middle (poised hover) -> Pure Zoom-In!
interface HummerBeat {
  start: number;
  end: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  facing: 1 | -1;
  isHover?: boolean;
}

// Hummingbird 3-place zip-stop-hover choreography (offsets relative to center, 1440x900)
// Goes: 1) Left -> 2) Right-Top -> 3) Exact Middle -> Pure Zoom-In (3.0s total preloader!)
const HUMMER_BEATS: readonly HummerBeat[] = [
  // Place 1: Zip in from left edge -> Left
  { start: 1.05, end: 1.22, fromX: -780, fromY: -60, toX: -300, toY: -50, facing: 1 },
  { start: 1.22, end: 1.44, fromX: -300, fromY: -50, toX: -300, toY: -50, facing: 1, isHover: true },

  // Place 2: Zip across -> Right-Top
  { start: 1.44, end: 1.6, fromX: -300, fromY: -50, toX: 270, toY: -145, facing: 1 },
  { start: 1.6, end: 1.82, fromX: 270, fromY: -145, toX: 270, toY: -145, facing: -1, isHover: true },

  // Place 3: Zip crisply into the EXACT MIDDLE (0, 0)
  { start: 1.82, end: 1.98, fromX: 270, fromY: -145, toX: 0, toY: 0, facing: -1 },
  { start: 1.98, end: 2.24, fromX: 0, fromY: 0, toX: 0, toY: 0, facing: 1, isHover: true },
];

const ZOOM_START = 2.24;
const ZOOM_DURATION = 0.76;
const TOTAL_DURATION = ZOOM_START + ZOOM_DURATION; // 3.0s exact

function easeOutExpo(u: number): number {
  return u >= 1 ? 1 : 1 - Math.pow(2, -10 * u);
}

export function BirdPreloader() {
  const [visible, setVisible] = useState(() => !hasPlayedThisLoad);
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lenis = useLenis();

  // Force scroll to top (so Hero image is always behind the transparent birds on refresh)
  // and lock page scroll while preloader is covering the viewport.
  useEffect(() => {
    if (!visible) return;

    const prevScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.history.scrollRestoration = prevScrollRestoration;
      lenis?.start();
    };
  }, [visible, lenis]);

  useGSAP(
    () => {
      if (!visible) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion || hasPlayedThisLoad) {
        hasPlayedThisLoad = true;
        window.dispatchEvent(new CustomEvent(PRELOADER_REVEAL_EVENT));
        setVisible(false);
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      };

      resize();
      window.addEventListener("resize", resize);

      // Paint solid white immediately so there is zero flash on frame 0
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);

      const state = { elapsed: 0 };
      let revealDispatched = false;

      const renderFrame = () => {
        const t = state.elapsed;
        const cx = width * 0.5;
        const cy = height * 0.5;
        const unitScale = Math.min(width / 1440, height / 900);
        const focal = FOCAL_LENGTH * Math.max(0.75, unitScale);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // 1. Plain white background
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);

        // 2. Punch transparent bird silhouettes through the white canvas
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "#000000";

        // Draw multi-POV flock birds (strictly culled when done or past near lens)
        for (let i = 0; i < BIRD_FLIGHTS.length; i++) {
          const flight = BIRD_FLIGHTS[i];
          if (t < flight.delay || t > flight.delay + flight.duration) continue;

          const u = (t - flight.delay) / flight.duration;
          const pos = evalCubicBezier3D(
            flight.p0,
            flight.p1,
            flight.p2,
            flight.p3,
            u
          );

          if (pos.z <= 48) continue;

          const tan = evalCubicBezierTangent3D(
            flight.p0,
            flight.p1,
            flight.p2,
            flight.p3,
            u
          );

          const p = focal / pos.z;
          const sx = cx + pos.x * p;
          const sy = cy + pos.y * p;

          const vx2d = tan.x * pos.z - pos.x * tan.z;
          const vy2d = tan.y * pos.z - pos.y * tan.z;
          const headingRad = Math.atan2(vy2d, vx2d);

          let alpha = 1;
          if (pos.z > 1750) {
            alpha = Math.max(0, Math.min(1, (2450 - pos.z) / 700));
          }

          const bankRad =
            flight.bankStart + (flight.bankEnd - flight.bankStart) * u;

          drawBirdByPOV(
            ctx,
            flight,
            sx,
            sy,
            p,
            headingRad,
            bankRad,
            t,
            alpha
          );
        }

        // 3. Draw Hovering Hummingbird: zip-stop-zip-stop (left -> right-top -> bottom -> right -> middle) -> pure zoom!
        const firstBeat = HUMMER_BEATS[0];
        if (t >= firstBeat.start) {
          const baseScale = 1.95 * Math.max(0.75, unitScale);
          let hx = cx;
          let hy = cy;
          let hScale = baseScale;
          let hoverBobY = 0;
          let tiltRad = 0;
          let facing: 1 | -1 = 1;

          if (t < ZOOM_START) {
            const active =
              HUMMER_BEATS.find((b) => t >= b.start && t < b.end) ??
              HUMMER_BEATS[HUMMER_BEATS.length - 1];

            const u = Math.max(
              0,
              Math.min(1, (t - active.start) / (active.end - active.start))
            );
            facing = active.facing;

            if (active.isHover) {
              hx = cx + active.toX * unitScale;
              hy = cy + active.toY * unitScale;
              // Crisp living hover bob & tiny tail-balance pitch
              const localT = t - active.start;
              hoverBobY = Math.sin(localT * 11) * 4;
              tiltRad = Math.sin(localT * 7) * 0.05;
            } else {
              // Snappy hummingbird dart with slight forward aerodynamic lean
              const e = easeOutExpo(u);
              const ox = active.fromX + (active.toX - active.fromX) * e;
              const oy = active.fromY + (active.toY - active.fromY) * e;
              hx = cx + ox * unitScale;
              hy = cy + oy * unitScale;
              tiltRad = (1 - e) * 0.28;
            }
          } else {
            // Pure exponential zoom-in straight from the middle (cx, cy) into the hero image
            const zp = Math.min(1, (t - ZOOM_START) / ZOOM_DURATION);
            const zoomCurve = Math.pow(zp, 4.2);
            hScale = baseScale + zoomCurve * 265;
            tiltRad = zp * 0.06;

            if (!revealDispatched && zp >= 0.44) {
              revealDispatched = true;
              window.dispatchEvent(new CustomEvent(PRELOADER_REVEAL_EVENT));
            }
          }

          drawHoveringHummingbird(
            ctx,
            hx,
            hy,
            hScale,
            t,
            hoverBobY,
            tiltRad,
            facing,
            1
          );
        }
      };

      const tween = gsap.to(state, {
        elapsed: TOTAL_DURATION,
        duration: TOTAL_DURATION,
        ease: "none",
        onUpdate: renderFrame,
        onComplete: () => {
          hasPlayedThisLoad = true;
          if (!revealDispatched) {
            revealDispatched = true;
            window.dispatchEvent(new CustomEvent(PRELOADER_REVEAL_EVENT));
          }
          setVisible(false);
        },
      });

      return () => {
        tween.kill();
        window.removeEventListener("resize", resize);
      };
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-bird-preloader
      data-lenis-prevent
      aria-hidden="true"
      className="fixed inset-0 z-[100] h-svh w-screen overflow-hidden select-none bg-transparent"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
