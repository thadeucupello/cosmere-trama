import { useEffect, useRef } from 'react';

/** Céu estrelado fixo, com uma faixa mais densa na diagonal. */
export default function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const paint = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      const total = Math.min(1500, (w * h) / 620);
      for (let i = 0; i < total; i += 1) {
        const x = rnd() * w;
        const band = i % 5 < 3;
        const spread = (rnd() + rnd() + rnd() - 1.5) * h * 0.42;
        const y = band ? h * (0.86 - (0.72 * x) / w) + spread : rnd() * h;
        const big = rnd() > 0.965;
        ctx.globalAlpha = big ? 0.95 : 0.16 + rnd() * 0.5;
        ctx.fillStyle = rnd() > 0.88 ? '#ffe3a0' : '#fff';
        ctx.beginPath();
        ctx.arc(x, y, big ? 1.1 + rnd() * 0.7 : 0.35 + rnd() * 0.45, 0, 7);
        ctx.fill();
      }
    };
    const resize = new ResizeObserver(paint);
    resize.observe(canvas);
    return () => resize.disconnect();
  }, []);
  return <canvas ref={ref} className="stars" aria-hidden="true" />;
}
