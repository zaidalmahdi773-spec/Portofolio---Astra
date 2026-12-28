"use client";

/**
 * "Argent Nocturne" — animated starfield background.
 *
 * One fixed <canvas>, one rAF loop, zero per-star DOM nodes.
 * Renders:
 *  - 3 parallax star layers drifting slowly (depth)
 *  - independent twinkle phases per star
 *  - occasional bright stars with a soft silver halo
 *  - delicate constellation links between nearby stars,
 *    fading in/out and reconnecting over time
 *  - luminous pulses traveling along some connections
 *  - rare shooting stars with short silver trails
 *  - gentle mouse parallax on the near layer
 *
 * Cursor illumination: a soft, neutral white light follows the pointer with
 * movement inertia, brightening the nearby darkness and the closest stars
 * like a diffused lamp in a dark chamber. No colored light, no trails.
 *
 * Reduced motion: static star field (no twinkle, no drift, no shooters,
 * no cursor illumination).
 * Cleanup: cancels rAF, removes listeners, disconnects observer.
 */

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  layer: number; // 0 far … 2 near
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  bright: boolean;
  // constellation bookkeeping
  cx?: number;
  cy?: number;
  links?: number[];
}

interface Pulse {
  link: number; // index into links array
  starI: number;
  t: number; // 0..1 along the line
  speed: number;
}

interface Shooter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0..1 remaining
  len: number;
}

const SILVER = "216, 220, 225"; // #D8DCE1 as rgb triplet
const MAX_DPR = 2;

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // soft fade-in once first frame is scheduled
    requestAnimationFrame(() => readyRef.current?.classList.add("is-ready"));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let stars: Star[] = [];
    let pulses: Pulse[] = [];
    let shooters: Shooter[] = [];

    // mouse parallax (smoothed)
    const target = { x: 0, y: 0 };
    const smoothed = { x: 0, y: 0 };

    // ── cursor illumination ──
    // Raw pointer state + the smoothed light that follows it. The light uses
    // exponential smoothing for visible (but gentle) movement inertia.
    const pointer = { x: -9999, y: -9999, inside: false, hasMoved: false, lastMove: 0 };
    const light = { x: -9999, y: -9999, intensity: 0 };

    // Frame-rate independent lerp helper.
    function approach(current: number, target: number, dt: number, rate: number) {
      return current + (target - current) * (1 - Math.exp(-rate * dt));
    }

    // Illumination footprint, scaled to the viewport and responsive.
    function lightRadius() {
      return Math.min(w, h) * 0.27;
    }

    function build() {
      // ~ hundreds of stars, scaled by viewport area with a mobile cap.
      const count = Math.min(380, Math.max(120, Math.round((w * h) / 4400)));
      stars = [];
      for (let i = 0; i < count; i++) {
        const layer = Math.floor(Math.random() * 3);
        const bright = Math.random() < 0.06;
        const star: Star = {
          x: Math.random() * w,
          y: Math.random() * h,
          r:
            layer === 2
              ? 0.9 + Math.random() * 1.1
              : 0.4 + Math.random() * 0.8,
          layer,
          baseAlpha:
            (layer === 0 ? 0.25 : layer === 1 ? 0.4 : 0.6) *
            (0.6 + Math.random() * 0.4),
          twinkleSpeed: 0.4 + Math.random() * 1.4,
          twinklePhase: Math.random() * Math.PI * 2,
          bright,
        };
        stars.push(star);
      }

      // Constellations: near + mid layer stars only, connect pairs within
      // a distance threshold, each node max 2 links → organic, sparse.
      const eligible = stars
        .map((s, i) => ({ s, i }))
        .filter(({ s }) => s.layer >= 1 && s.r > 0.9);
      for (const star of stars) {
        star.links = [];
      }
      const maxLinkDist = Math.min(120, Math.max(70, w * 0.05));
      for (const { s: st, i } of eligible) {
        if ((st.links?.length ?? 0) >= 2) continue;
        const candidates = eligible
          .filter(
            ({ s: o, i: j }) =>
              j !== i &&
              (o.links?.length ?? 0) < 2 &&
              !o.links?.includes(i) &&
              !o.links?.includes(i),
          )
          .map(({ s: o, i: j }) => ({
            j,
            d: Math.hypot(o.x - st.x, o.y - st.y),
          }))
          .filter(({ d }) => d > 24 && d < maxLinkDist)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2);
        for (const c of candidates) {
          if ((st.links?.length ?? 0) >= 2) break;
          if (st.links && !st.links.includes(c.j)) {
            st.links.push(c.j);
            stars[c.j].links?.push(i);
          }
        }
      }

      pulses = [];
    }

    function resize() {
      const cv = canvas;
      if (!cv || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduceMotion) drawStatic();
    }

    function drawStatic() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${SILVER}, ${s.baseAlpha.toFixed(3)})`;
        ctx.fill();
        if (s.bright) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${SILVER}, ${(s.baseAlpha * 0.15).toFixed(3)})`;
          ctx.fill();
        }
      }
    }

    function drawShooter(sh: Shooter, dt: number) {
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.life -= dt / 1.6;
      if (sh.life <= 0 || sh.x < -100 || sh.x > w + 100 || sh.y > h + 100) {
        return false;
      }
      if (!ctx) return true;
      const fade = Math.sin(sh.life * Math.PI); // ease in/out
      const nx = sh.x - sh.vx * sh.len;
      const ny = sh.y - sh.vy * sh.len;
      const grad = ctx.createLinearGradient(sh.x, sh.y, nx, ny);
      grad.addColorStop(0, `rgba(245, 246, 248, ${0.85 * fade})`);
      grad.addColorStop(1, "rgba(245, 246, 248, 0)");
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(nx, ny);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      return true;
    }

    /** Soft, neutral white cursor light — additive over the dark scene. */
    function drawLight() {
      if (!ctx || light.intensity <= 0.012) return;
      const a = light.intensity;
      const R = lightRadius();

      ctx.globalCompositeOperation = "lighter";

      // Broad diffusion — the wide, gradual halo with no visible boundary.
      const outer = ctx.createRadialGradient(
        light.x,
        light.y,
        0,
        light.x,
        light.y,
        R,
      );
      outer.addColorStop(0, `rgba(255, 255, 255, ${(0.17 * a).toFixed(3)})`);
      outer.addColorStop(0.3, `rgba(255, 255, 255, ${(0.115 * a).toFixed(3)})`);
      outer.addColorStop(0.62, `rgba(255, 255, 255, ${(0.055 * a).toFixed(3)})`);
      outer.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.arc(light.x, light.y, R, 0, Math.PI * 2);
      ctx.fill();

      // Bright central region — a clearly visible but edge-less core.
      const coreR = R * 0.42;
      const core = ctx.createRadialGradient(
        light.x,
        light.y,
        0,
        light.x,
        light.y,
        coreR,
      );
      core.addColorStop(0, `rgba(255, 255, 255, ${(0.44 * a).toFixed(3)})`);
      core.addColorStop(0.45, `rgba(255, 255, 255, ${(0.21 * a).toFixed(3)})`);
      core.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(light.x, light.y, coreR, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = "source-over";
    }

    /** 0..1 closeness of a point to the cursor light center. */
    function lightProximity(x: number, y: number) {
      if (light.intensity <= 0.02) return 0;
      const d = Math.hypot(x - light.x, y - light.y);
      const reach = lightRadius() * 0.95;
      if (d >= reach) return 0;
      return 1 - d / reach;
    }

    function frame(time: number) {
      if (!running || !ctx) return;
      const dt = Math.min((time - (frame as any).last || 16) / 1000, 0.05);
      (frame as any).last = time;

      smoothed.x += (target.x - smoothed.x) * 0.04;
      smoothed.y += (target.y - smoothed.y) * 0.04;

      // ── cursor light follow (exponential inertia) ──
      if (pointer.inside && pointer.hasMoved) {
        // First move: appear at the cursor instead of swooping in.
        if (light.intensity <= 0.02) {
          light.x = pointer.x;
          light.y = pointer.y;
        }
        light.x = approach(light.x, pointer.x, dt, 9);
        light.y = approach(light.y, pointer.y, dt, 9);
        // Moving: full strength. Idle: ease into a slightly softer glow
        // so stopping feels natural, without the light disappearing.
        const idleFor = performance.now() - pointer.lastMove;
        const idleTarget = idleFor > 2200 ? 0.82 : 1;
        light.intensity = approach(light.intensity, idleTarget, dt, idleTarget < light.intensity ? 1.1 : 3);
      } else {
        // Gentle fade when the pointer leaves the active area.
        light.intensity = approach(light.intensity, 0, dt, 1.8);
      }

      ctx.clearRect(0, 0, w, h);

      const layerDrift = [2.0, 3.6, 6.0]; // px per second per layer
      const layerParallax = [2, 5, 10]; // px at full mouse offset

      // ── stars ──
      for (const s of stars) {
        // slow drift creates depth
        s.x += layerDrift[s.layer] * dt;
        if (s.x > w + 4) s.x = -4;
        const par =
          layerParallax[s.layer] * 0.16 *
          (s.bright ? 1.2 : 1);

        const px = s.x - smoothed.x * par;
        const py = s.y - smoothed.y * par;

        // Stars brighten slightly in the cursor light — neutral white.
        const near = lightProximity(px, py);
        const lit = near * near * 0.55;
        const tw = Math.min(
          1,
          s.baseAlpha *
            (0.62 + 0.38 * Math.sin(time / 1000 * s.twinkleSpeed + s.twinklePhase)) +
            lit,
        );

        ctx.beginPath();
        ctx.arc(px, py, s.r * (1 + 0.35 * near), 0, Math.PI * 2);
        ctx.fillStyle = near > 0.05
          ? `rgba(255, 255, 255, ${tw.toFixed(3)})`
          : `rgba(${SILVER}, ${tw.toFixed(3)})`;
        ctx.fill();

        if (s.bright) {
          const glow = 0.1 * (0.7 + 0.3 * Math.sin(time / 1000 * s.twinkleSpeed + s.twinklePhase));
          ctx.beginPath();
          ctx.arc(px, py, s.r * 4.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 246, 248, ${glow.toFixed(3)})`;
          ctx.fill();
          // faint cross shimmer
          ctx.strokeStyle = `rgba(${SILVER}, ${(glow * 0.9).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(px - s.r * 4, py);
          ctx.lineTo(px + s.r * 4, py);
          ctx.moveTo(px, py - s.r * 4);
          ctx.lineTo(px, py + s.r * 4);
          ctx.stroke();
        }
      }

      // ── constellation links ──
      ctx.lineCap = "round";
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        if (!st.links || st.links.length === 0) continue;
        const par = layerParallax[st.layer] * 0.16;
        const px1 = st.x - smoothed.x * par;
        const py1 = st.y - smoothed.y * par;
        for (const j of st.links) {
          if (j < i) continue; // draw each pair once
          const o = stars[j];
          const par2 = layerParallax[o.layer] * 0.16;
          const px2 = o.x - smoothed.x * par2;
          const py2 = o.y - smoothed.y * par2;

          // slow fade cycle — lines appear, hold, dissolve
          // Lines become slightly more visible near the cursor light,
          // but stay secondary to the main illumination.
          const cycle = (time / 1000 * 0.08 + i * 1.7) % 1;
          const near = lightProximity((px1 + px2) / 2, (py1 + py2) / 2);
          let alpha =
            0.05 +
            0.1 * Math.min(1, Math.max(0, 1 - Math.abs(cycle * 2 - 1))) +
            near * 0.14;
          ctx.beginPath();
          ctx.moveTo(px1, py1);
          ctx.lineTo(px2, py2);
          ctx.strokeStyle = near > 0.1
            ? `rgba(255, 255, 255, ${Math.min(0.4, alpha).toFixed(3)})`
            : `rgba(${SILVER}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // ── luminous pulses traveling along links ──
      if (pulses.length < 5 && Math.random() < dt * 0.9) {
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          if (st.links?.length) {
            pulses.push({
              starI: i,
              link: st.links[Math.floor(Math.random() * st.links.length)],
              t: 0,
              speed: 0.25 + Math.random() * 0.35,
            });
            break;
          }
        }
      }
      pulses = pulses.filter((p) => {
        const a = stars[p.starI];
        const b = stars[p.link];
        if (!a || !b) return false;
        p.t += dt * p.speed;
        if (p.t > 1) return false;
        const parA = layerParallax[a.layer] * 0.16;
        const parB = layerParallax[b.layer] * 0.16;
        const x = a.x - smoothed.x * parA + (b.x - smoothed.x * parB - (a.x - smoothed.x * parA)) * p.t;
        const y = a.y - smoothed.y * parA + (b.y - smoothed.y * parB - (a.y - smoothed.y * parA)) * p.t;
        if (!ctx) return true;
        const glow = 0.5 * Math.sin(p.t * Math.PI);
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 246, 248, ${glow.toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 246, 248, ${(glow * 0.18).toFixed(3)})`;
        ctx.fill();
        return true;
      });

      // ── shooting stars — rare, refined ──
      if (
        shooters.length < 2 &&
        Math.random() < dt / 12 // avg every ~12s — rare, special
      ) {
        const fromLeft = Math.random() < 0.5;
        const angle = (Math.PI / 180) * (18 + Math.random() * 22);
        const speed = 320 + Math.random() * 260;
        shooters.push({
          x: fromLeft ? -20 : w * (0.3 + Math.random() * 0.7),
          y: Math.random() * h * 0.5,
          vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
          vy: Math.sin(angle) * speed,
          life: 1,
          len: 90 + Math.random() * 70,
        });
      }
      shooters = shooters.filter((sh) => drawShooter(sh, dt));

      // ── cursor illumination, drawn last so it lights everything ──
      drawLight();

      raf = requestAnimationFrame(frame);
    }

    function onPointerMove(e: PointerEvent) {
      target.x = (e.clientX / w - 0.5) * 2;
      target.y = (e.clientY / h - 0.5) * 2;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.hasMoved = e.pointerType === "mouse" || e.pointerType === "pen";
      pointer.lastMove = performance.now();
      pointer.inside = true;
    }
    function onMouseLeave() {
      target.x = 0;
      target.y = 0;
      pointer.inside = false;
    }
    function onVisibility() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduceMotion) {
        running = true;
        (frame as any).last = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onMouseLeave);
      (frame as any).last = 0;
      raf = requestAnimationFrame(frame);
      document.addEventListener("visibilitychange", onVisibility);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={readyRef} className="starfield-mount" aria-hidden="true">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="starfield"
      />
      <div className="starfield-veil" />
    </div>
  );
}
