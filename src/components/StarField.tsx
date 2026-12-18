"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
};

const WAKE_RADIUS = 170; // how far from the cursor stars light up
const LINK_DISTANCE = 110; // stars closer than this can be joined by a line
const STAR_RGB = "236, 235, 230"; // same as --ink

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const maybeCanvas = canvasRef.current;
    if (!maybeCanvas) return;
    const maybeCtx = maybeCanvas.getContext("2d");
    if (!maybeCtx) return;
    const canvas: HTMLCanvasElement = maybeCanvas;
    const ctx: CanvasRenderingContext2D = maybeCtx;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const pointer = { x: -9999, y: -9999 };
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const makeStars = () => {
      const count = Math.min(170, Math.max(70, Math.round((width * height) / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;
      const glow: number[] = new Array(stars.length).fill(0);

      // 1. Move and draw each star. Stars near the cursor get brighter.
      stars.forEach((s, i) => {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }
        const dist = Math.hypot(s.x - pointer.x, s.y - pointer.y);
        const near = dist < WAKE_RADIUS ? 1 - dist / WAKE_RADIUS : 0;
        glow[i] = near;

        const twinkle = 0.4 + 0.25 * Math.sin(t * s.speed + s.phase);
        const alpha = Math.min(1, twinkle + near * 0.6);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + near * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${STAR_RGB}, ${alpha})`;
        ctx.fill();
      });

      // 2. Join close stars with thin lines. Near the cursor the lines glow.
      ctx.lineWidth = 0.6;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          if (dx * dx + dy * dy > LINK_DISTANCE * LINK_DISTANCE) continue;
          const closeness = 1 - Math.hypot(dx, dy) / LINK_DISTANCE;
          const boost = Math.min(glow[i], glow[j]);
          const alpha = closeness * (0.1 + boost * 0.7);
          ctx.strokeStyle = `rgba(${STAR_RGB}, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.stroke();
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);

    // People who prefer less motion get a still sky, no animation.
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onMove);
      document.addEventListener("pointerleave", onLeave);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}