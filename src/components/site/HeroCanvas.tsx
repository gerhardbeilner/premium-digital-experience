import { useEffect, useRef } from "react";

/** Field of dots that moves in slow waves and glows red around the pointer. */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const palette = ["--primary", "--primary-glow", "--muted-foreground", "--border"].map(
      (name) => styles.getPropertyValue(name).trim() || "red",
    );
    const base = styles.getPropertyValue("--foreground").trim() || "white";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let raf = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const gap = 30;
      const time = t / 1000;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const wave =
            Math.sin(x * 0.012 + time * 0.9) +
            Math.cos(y * 0.014 - time * 0.7) +
            Math.sin((x + y) * 0.006 + time * 0.5);
          const n = (wave + 3) / 6;
          const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 260);
          const colored = near > 0.05 || n > 0.78;
          const accent = palette[Math.round((x + y) / gap) % palette.length] ?? base;
          ctx.globalAlpha = colored ? Math.min(1, 0.45 + near * 0.55) : 0.06 + n * 0.16;
          ctx.fillStyle = colored ? accent : base;
          ctx.beginPath();
          ctx.arc(x, y + (n - 0.5) * 8, 0.8 + n * 1.6 + near * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const loop = (t: number) => {
      if (window.scrollY < h) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
    />
  );
}
