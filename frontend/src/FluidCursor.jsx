import { useEffect, useRef } from "react";
import "./FluidCursor.css";

export default function FluidCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const W = 160;
    const H = 90;
    const N = W * H;

    const field = () => new Float32Array(N);

    let vx = field();
    let vy = field();

    let r = field();
    let g = field();
    let b = field();

    const pressure = field();
    const divergence = field();

    let animationId;
    let lastX = null;
    let lastY = null;
    let lastMove = 0;
    let lastFrame = performance.now();
    let hueIndex = 0;

    const colors = [
      [38, 103, 84],
      [55, 142, 113],
      [132, 149, 128],
      [37, 182, 154],
      [100, 125, 100],
    ];

    const idx = (x, y) =>
      Math.max(0, Math.min(H - 1, y)) * W +
      Math.max(0, Math.min(W - 1, x));

    canvas.width = W;
    canvas.height = H;

    const sample = (a, x, y) => {
      x = Math.max(0, Math.min(W - 1.01, x));
      y = Math.max(0, Math.min(H - 1.01, y));

      const x0 = Math.floor(x);
      const y0 = Math.floor(y);
      const fx = x - x0;
      const fy = y - y0;

      return (
        a[idx(x0, y0)] * (1 - fx) * (1 - fy) +
        a[idx(x0 + 1, y0)] * fx * (1 - fy) +
        a[idx(x0, y0 + 1)] * (1 - fx) * fy +
        a[idx(x0 + 1, y0 + 1)] * fx * fy
      );
    };

    const advect = (a, u, v, decay) => {
      const out = field();

      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = idx(x, y);

          out[i] =
            sample(a, x - u[i], y - v[i]) * decay;
        }
      }

      return out;
    };

    const splat = (x, y, dx, dy, color) => {
      const radius = 4;

      for (let oy = -radius; oy <= radius; oy++) {
        for (let ox = -radius; ox <= radius; ox++) {
          const px = Math.round(x + ox);
          const py = Math.round(y + oy);

          if (
            px < 0 || px >= W ||
            py < 0 || py >= H
          ) continue;

          const weight = Math.exp(
            -(ox * ox + oy * oy) / 9
          );

          const i = idx(px, py);

          vx[i] += dx * weight;
          vy[i] += dy * weight;

          r[i] = Math.min(
            255, r[i] + color[0] * weight * 0.6
          );

          g[i] = Math.min(
            255, g[i] + color[1] * weight * 0.6
          );

          b[i] = Math.min(
            255, b[i] + color[2] * weight * 0.6
          );
        }
      }
    };

    const move = (e) => {
      if (e.pointerType === "touch") return;

      const x = e.clientX / window.innerWidth * W;
      const y = e.clientY / window.innerHeight * H;

      const now = performance.now();

      if (
        lastX === null ||
        now - lastMove > 250
      ) {
        lastX = x;
        lastY = y;
        lastMove = now;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;

      const distance = Math.hypot(dx, dy);

      if (distance < 0.12) return;

      const steps = Math.min(
        16,
        Math.ceil(distance * 2)
      );

      const color = colors[
        Math.floor(hueIndex / 24) % colors.length
      ];

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;

        splat(
          lastX + dx * t,
          lastY + dy * t,

          Math.max(-1.2, Math.min(1.2, dx * 0.18)),
          Math.max(-1.2, Math.min(1.2, dy * 0.18)),

          color
        );
      }

      hueIndex++;
      lastX = x;
      lastY = y;
      lastMove = now;
    };

    const project = () => {
      pressure.fill(0);

      for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const i = idx(x, y);

          divergence[i] = (
            vx[idx(x + 1, y)] -
            vx[idx(x - 1, y)] +
            vy[idx(x, y + 1)] -
            vy[idx(x, y - 1)]
          ) * 0.5;
        }
      }

      // Pressure solve: liquid ko outward explode
      // karne ke bajaye smoother flow maintain karna
      for (let k = 0; k < 14; k++) {
        for (let y = 1; y < H - 1; y++) {
          for (let x = 1; x < W - 1; x++) {
            const i = idx(x, y);

            pressure[i] = (
              pressure[idx(x - 1, y)] +
              pressure[idx(x + 1, y)] +
              pressure[idx(x, y - 1)] +
              pressure[idx(x, y + 1)] -
              divergence[i]
            ) / 4;
          }
        }
      }

      for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const i = idx(x, y);

          vx[i] -= (
            pressure[idx(x + 1, y)] -
            pressure[idx(x - 1, y)]
          ) * 0.5;

          vy[i] -= (
            pressure[idx(x, y + 1)] -
            pressure[idx(x, y - 1)]
          ) * 0.5;

          vx[i] *= 0.985;
          vy[i] *= 0.985;
        }
      }
    };

    const animate = (now) => {
      const elapsed = Math.min(
        (now - lastFrame) / 16.67,
        2
      );

      lastFrame = now;

      vx = advect(vx, vx, vy, 1);
      vy = advect(vy, vx, vy, 1);

      project();

      // Slow fade: roughly 2–3 seconds tak
      // visible rehne ke liye
      const fade = Math.pow(1.000, elapsed);

      r = advect(r, vx, vy, fade);
      g = advect(g, vx, vy, fade);
      b = advect(b, vx, vy, fade);

      const frame = ctx.createImageData(W, H);

      for (let i = 0; i < N; i++) {
        const intensity = Math.max(
          r[i], g[i], b[i]
        );

        if (intensity < 1) continue;

        // Colour ko alpha ke saath normalize karna
        // taaki cream background par dye visible rahe
        frame.data[i * 4] = r[i] / intensity * 255;
        frame.data[i * 4 + 1] = g[i] / intensity * 255;
        frame.data[i * 4 + 2] = b[i] / intensity * 255;

        frame.data[i * 4 + 3] = Math.min(
          165,
          intensity * 0.9
        );
      }

      ctx.putImageData(frame, 0, 0);

      animationId = requestAnimationFrame(animate);
    };

    const reset = () => {
      lastX = null;
      lastY = null;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener(
      "pointerleave",
      reset
    );

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);

      document.documentElement.removeEventListener(
        "pointerleave",
        reset
      );

      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fluid-cursor"
      aria-hidden="true"
    />
  );
}