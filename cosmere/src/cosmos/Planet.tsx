import { useEffect, useRef, type CSSProperties } from 'react';
import { cosmos } from '../data/cosmos';
import { drawPlanet, prefersStill, type Light, type PlanetKind } from './renderer';

interface Props { kind: PlanetKind; className?: string; light?: Light; max?: number }

/** Um planeta girando devagar. Só anima enquanto está na tela. */
export default function Planet({ kind, className = '', light = [-0.55, 0.6, 0.55], max = 520 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [lx, ly, lz] = light;

  useEffect(() => {
    const canvas = ref.current!;
    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      const size = Math.min(max, canvas.clientWidth * Math.min(devicePixelRatio, 2));
      canvas.classList.toggle('is-flat', !drawPlanet(canvas, kind, size, now / 26000 + 1, [lx, ly, lz]));
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return;
      last = now;
      draw(now);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      if (prefersStill()) draw(0);
      else frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [kind, lx, ly, lz, max]);

  return <canvas ref={ref} className={`planet ${className}`} style={{ '--world': cosmos.find((w) => w.id === kind)!.color } as CSSProperties} aria-hidden="true" />;
}
