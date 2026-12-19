// src/components/HexBackground.js
// Animated, softly "shimmying" hexagon background drawn on a canvas.
import React, { useEffect, useRef } from "react";

// Coloured light sources that drift slowly and tint the hexagons near them.
const BLOBS = [
  { x: 0.12, y: 0.10, color: [40, 110, 255] },  // blue
  { x: 0.42, y: 0.18, color: [120, 50, 200] },  // purple
  { x: 0.10, y: 0.80, color: [200, 40, 50] },   // red
  { x: 0.45, y: 0.58, color: [245, 120, 20] },  // orange
  { x: 0.86, y: 0.25, color: [250, 200, 30] },  // yellow
  { x: 0.85, y: 0.90, color: [20, 200, 190] },  // teal
];

const BASE = [22, 14, 34]; // dark base tone between the lights
const FPS = 30;

function hexPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6; // pointy-top
    const px = cx + r * Math.cos(a);
    const py = cy + r * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

const HexBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let hexes = [];
    let frameId = 0;
    let last = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r = width < 600 ? 34 : 50;
      const w = Math.sqrt(3) * r;
      const h = 1.5 * r;
      hexes = [];
      for (let row = -1; row * h < height + r * 2; row++) {
        for (let col = -1; col * w < width + w; col++) {
          hexes.push({
            x: col * w + (row % 2 ? w / 2 : 0),
            y: row * h,
            r,
            phase: Math.random() * Math.PI * 2,
            speed: 0.6 + Math.random() * 0.9,
            jitter: 0.6 + Math.random() * 1.2,
          });
        }
      }
    };

    const draw = (t) => {
      const time = t / 1000;
      ctx.fillStyle = `rgb(${BASE.join(",")})`;
      ctx.fillRect(0, 0, width, height);

      // drifting light positions
      const lights = BLOBS.map((b, i) => ({
        x: (b.x + 0.06 * Math.sin(time * 0.15 + i * 1.7)) * width,
        y: (b.y + 0.06 * Math.cos(time * 0.12 + i * 2.3)) * height,
        color: b.color,
      }));
      const reach = Math.max(width, height) * 0.38;

      for (const hx of hexes) {
        // gentle in/out "shimmy" plus a tiny vibration
        const pulse = Math.sin(time * hx.speed + hx.phase);
        const scale = 0.88 + 0.05 * pulse;
        const jx = Math.sin(time * 9 * hx.speed + hx.phase) * hx.jitter * 0.6;
        const jy = Math.cos(time * 7 * hx.speed + hx.phase) * hx.jitter * 0.6;
        const cx = hx.x + jx;
        const cy = hx.y + jy;

        // mix colours from nearby lights
        let rr = 0, gg = 0, bb = 0, wsum = 0;
        for (const l of lights) {
          const d = Math.hypot(cx - l.x, cy - l.y) / reach;
          const wgt = Math.exp(-d * d * 2.2);
          rr += l.color[0] * wgt;
          gg += l.color[1] * wgt;
          bb += l.color[2] * wgt;
          wsum += wgt;
        }
        const k = Math.min(1, wsum) * (0.78 + 0.22 * pulse);
        const mix = (c, i) => Math.round(BASE[i] + ((c / (wsum || 1)) - BASE[i]) * k);
        const R = mix(rr, 0), G = mix(gg, 1), B = mix(bb, 2);

        const size = hx.r * scale;
        hexPath(ctx, cx, cy, size);
        const grad = ctx.createLinearGradient(cx, cy - size, cx, cy + size);
        grad.addColorStop(0, `rgb(${Math.min(255, R + 35)},${Math.min(255, G + 30)},${Math.min(255, B + 30)})`);
        grad.addColorStop(1, `rgb(${Math.round(R * 0.45)},${Math.round(G * 0.45)},${Math.round(B * 0.45)})`);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = 1.2;
        ctx.strokeStyle = `rgba(${Math.min(255, R + 80)},${Math.min(255, G + 70)},${Math.min(255, B + 70)},${0.25 + 0.25 * k})`;
        ctx.stroke();
      }

      // dim everything so content on top stays readable
      ctx.fillStyle = "rgba(8, 6, 16, 0.38)";
      ctx.fillRect(0, 0, width, height);
    };

    const loop = (t) => {
      frameId = requestAnimationFrame(loop);
      if (t - last < 1000 / FPS) return;
      last = t;
      draw(t);
    };

    const onResize = () => {
      build();
      draw(performance.now());
    };

    build();
    if (reduceMotion) draw(0);
    else frameId = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hex-bg" aria-hidden="true" />;
};

export default HexBackground;
