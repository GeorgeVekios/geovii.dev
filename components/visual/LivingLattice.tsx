"use client";

import { useEffect, useRef } from "react";
import type { LatticeShape } from "@/types";
import { FORM_DESCRIPTIONS, POINT_COUNT, getForm, type Point } from "./lattice-forms";

type Props = {
  shape: LatticeShape;
  /** e.g. "Fig. 1" */
  fig?: string;
  /** e.g. "Trajectory" */
  caption?: string;
  /** Makes the plate a button (tap/click to advance). */
  onActivate?: () => void;
  activateLabel?: string;
  className?: string;
};

const INK: [number, number, number] = [236, 233, 226];
const SIG: [number, number, number] = [226, 166, 87];
const DURATION = 950;
const STAGGER = 380;
const TILT = -0.36;
const SPIN = 0.00021;
const REST_ANGLE = 0.6;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type Engine = { morph: (shape: LatticeShape) => void };

/**
 * A 216-point cloud drawn on a HiDPI canvas, framed by four crop marks.
 * Changing `shape` morphs every point to its counterpart in the new form
 * with a staggered ease; with reduced motion it redraws statically.
 */
export default function LivingLattice({
  shape,
  fig,
  caption,
  onActivate,
  activateLabel = "Show the next figure",
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const shapeRef = useRef(shape);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active = shapeRef.current;
    let to: Point[] = getForm(active);
    const cur: Point[] = to.map((p) => [...p] as Point);
    let from: Point[] = cur.map((p) => [...p] as Point);
    const delay = new Float32Array(POINT_COUNT);
    let start = -1e9;
    let W = 0;
    let H = 0;
    let raf = 0;
    let onScreen = true;

    const draw = (now: number) => {
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2 - H * 0.02;
      const R = W * 0.36;

      // soft light pool beneath the object
      const gy = cy + R * 1.18;
      const pool = ctx.createRadialGradient(cx, gy, 0, cx, gy, R * 1.05);
      pool.addColorStop(0, "rgba(236,233,226,0.07)");
      pool.addColorStop(1, "rgba(236,233,226,0)");
      ctx.save();
      ctx.translate(cx, gy);
      ctx.scale(1, 0.18);
      ctx.translate(-cx, -gy);
      ctx.fillStyle = pool;
      ctx.beginPath();
      ctx.arc(cx, gy, R * 1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const a = reduce ? REST_ANGLE : now * SPIN;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(TILT);
      const sb = Math.sin(TILT);
      const elapsed = now - start;
      const small = W < 150;

      for (let i = 0; i < POINT_COUNT; i++) {
        const t = reduce ? 1 : easeInOutCubic(Math.min(1, Math.max(0, (elapsed - delay[i]) / DURATION)));
        const f = from[i];
        const g = to[i];
        const c = cur[i];
        for (let k = 0; k < 4; k++) c[k] = f[k] + (g[k] - f[k]) * t;

        const x1 = c[0] * ca + c[2] * sa;
        const z1 = -c[0] * sa + c[2] * ca;
        const y2 = c[1] * cb - z1 * sb;
        const z2 = c[1] * sb + z1 * cb;
        const per = 3.2 / (3.2 + z2);
        const sx = cx + x1 * R * per;
        const sy = cy + y2 * R * per;
        const depth = Math.min(1, Math.max(0, (1.3 - z2) / 2.6));
        const acc = c[3];
        const rad = (small ? 0.8 : 0.9) + depth * (small ? 1.0 : 1.35) + acc * 0.5;
        const alpha = Math.min(1, 0.16 + depth * 0.72 + acc * 0.25);
        const r = (INK[0] + (SIG[0] - INK[0]) * acc) | 0;
        const gg = (INK[1] + (SIG[1] - INK[1]) * acc) | 0;
        const b = (INK[2] + (SIG[2] - INK[2]) * acc) | 0;
        ctx.fillStyle = `rgba(${r},${gg},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (reduce || raf || !onScreen || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const size = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const resizeObserver = new ResizeObserver(size);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) play();
      else pause();
    });
    visibilityObserver.observe(canvas);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);

    engineRef.current = {
      morph(next) {
        if (next === active) return;
        active = next;
        from = cur.map((p) => [...p] as Point);
        to = getForm(next);
        start = performance.now();
        for (let i = 0; i < POINT_COUNT; i++) delay[i] = Math.random() * STAGGER;
        if (reduce || !raf) draw(start);
      },
    };

    size();
    play();

    return () => {
      pause();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    shapeRef.current = shape;
    engineRef.current?.morph(shape);
  }, [shape]);

  return (
    <figure className={["lattice", className].filter(Boolean).join(" ")}>
      <div className="lattice__plate">
        <canvas ref={canvasRef} role="img" aria-label={FORM_DESCRIPTIONS[shape]} />
        <i aria-hidden="true" />
        {onActivate ? (
          <button type="button" className="lattice__hit" onClick={onActivate} aria-label={activateLabel} />
        ) : null}
      </div>
      {fig || caption ? (
        <figcaption className="lattice__caption">
          <span className="lattice__fig">{fig}</span>
          <span className="lattice__cap" key={caption}>
            {caption}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
