import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { books } from '../data/books';
import { cosmos } from '../data/cosmos';
import { getThumb } from '../data/thumbs';
import { drawPlanet, HALO, prefersStill, type Light } from './renderer';
import Stars from './Stars';

const TAU = Math.PI * 2;
const COUNT = cosmos.length;
const ease = (t: number) => t * t * (3 - 2 * t);

/** O sistema da Cosmere: gira sozinho, gira com o arrasto e aproxima o mundo escolhido. */
export default function CosmereSystem() {
  const stage = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLCanvasElement>(null);
  const planets = useRef<(HTMLButtonElement | null)[]>([]);
  const title = useRef<HTMLSpanElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const sim = useRef({ angle: 0.5, speed: 0, zoom: cosmos.map(() => 0), sel: -1, hover: -1, playing: true, drag: false, moved: 0, x: 0, side: cosmos.map(() => 0), labelY: cosmos.map(() => 0) });
  const [sel, setSel] = useState(-1);
  const [playing, setPlaying] = useState(true);
  const world = sel >= 0 ? cosmos[sel] : null;
  const book = world?.bookId ? books.find((b) => b.id === world.bookId) : undefined;

  const choose = useCallback((i: number) => { sim.current.sel = i; setSel(i); }, []);
  const step = (d: number) => choose((sel + d + COUNT) % COUNT);

  useEffect(() => {
    if (prefersStill()) { sim.current.playing = false; setPlaying(false); }
    const box = stage.current!;
    const still = prefersStill();
    let W = 0;
    let H = 0;
    let word = { left: 0, right: 0, top: 0, bottom: 0 };
    let half: number[] = [];
    let frame = 0;
    let last = 0;
    const dpr = Math.min(devicePixelRatio, 2);
    const measure = () => {
      if (!lines.current) return; // a pessoa já saiu da página
      W = box.clientWidth;
      H = box.clientHeight;
      lines.current.width = W * dpr;
      lines.current.height = H * dpr;
      // se o aparelho aumenta a letra, o título encolhe para caber
      const heading = title.current!.parentElement!;
      heading.style.fontSize = '';
      const wide = title.current!.getBoundingClientRect().width;
      if (wide > W * 0.96) heading.style.fontSize = `${(parseFloat(getComputedStyle(heading).fontSize) * W * 0.94) / wide}px`;
      const a = box.getBoundingClientRect();
      const b = title.current!.getBoundingClientRect();
      const mid = (b.top + b.bottom) / 2 - a.top;
      const cap = parseFloat(getComputedStyle(title.current!).fontSize) * 0.37;
      word = { left: b.left - a.left, right: b.right - a.left, top: mid - cap, bottom: mid + cap };
      half = labels.current.map((el) => el!.offsetWidth / 2);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const s = sim.current;
      const phone = W < 760;
      const cruise = s.playing && s.sel < 0 && !s.drag ? (s.hover >= 0 ? 0.012 : 0.075) : 0;
      if (!s.drag) { s.speed += (cruise - s.speed) * Math.min(1, dt * 2.2); s.angle += s.speed * dt; }

      const unit = phone ? W * 0.155 : Math.min(W * 0.075, H * 0.15);
      const rx = W / 2 - unit * (phone ? 0.62 : 1.05);
      const cy = (H - (phone ? 92 : 64)) / 2; // sobra embaixo para os controles
      const ry = cy - unit * 0.98;
      const ctx = lines.current!.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const near = Math.max(...s.zoom);

      cosmos.forEach((w, i) => {
        const a = s.angle + (i / COUNT) * TAU;
        const depth = Math.sin(a);
        const goal = s.sel === i ? 1 : 0;
        const z = s.zoom[i];
        s.zoom[i] = still ? goal : Math.abs(goal - z) < 0.002 ? goal : z + Math.sign(goal - z) * Math.min(Math.abs(goal - z), dt * 1.5);
        const t = ease(s.zoom[i]);

        // órbita e rastro
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(255,255,255,${0.17 * (1 - near * 0.7)})`;
        ctx.beginPath();
        ctx.ellipse(W / 2, cy, rx * w.orbit, ry * w.orbit, 0, 0, TAU);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.strokeStyle = w.color;
        for (let k = 0; k < 14; k += 1) {
          ctx.globalAlpha = (1 - k / 14) * (1 - near * 0.8);
          ctx.beginPath();
          ctx.ellipse(W / 2, cy, rx * w.orbit, ry * w.orbit, 0, a - (k + 1) * 0.045, a - k * 0.045);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        const ox = W / 2 + Math.cos(a) * rx * w.orbit;
        const oy = cy + depth * ry * w.orbit;
        const os = unit * w.size * (0.94 + depth * 0.26) * (s.hover === i && s.sel < 0 ? 1.14 : 1);
        const fs = phone ? Math.min(W * 0.62, H * 0.33) : Math.min(W * 0.44, H * 0.8);
        const x = ox + ((phone ? W * 0.5 : W * 0.27) - ox) * t;
        const y = oy + ((phone ? H * 0.2 : H * 0.48) - oy) * t;
        const size = os + (fs - os) * t;

        const el = planets.current[i]!;
        const hit = Math.max(size, 44);
        el.style.width = `${hit}px`;
        el.style.height = `${hit}px`;
        el.style.transform = `translate(${x - hit / 2}px, ${y - hit / 2}px)`;
        el.style.zIndex = t > 0.01 ? '6' : depth > 0 ? '4' : '1';
        el.style.opacity = String(s.sel >= 0 && s.sel !== i ? 1 - near * 0.7 : 1);
        const canvas = el.firstElementChild as HTMLCanvasElement;
        const full = size * HALO;
        canvas.style.width = canvas.style.height = `${full}px`;
        // a luz vem do centro do sistema
        const orbitLight: Light = [-Math.cos(a) * 0.8, depth * 0.7, 0.62 - depth * 0.2];
        const light = orbitLight.map((v, k) => v + ([-0.62, 0.5, 0.6][k] - v) * t) as Light;
        const ok = drawPlanet(canvas, w.id, Math.min(900, full * dpr), now / (t > 0.5 ? 16000 : 9000) + i * 2, light);
        canvas.classList.toggle('is-flat', !ok);

        const label = labels.current[i]!;
        // O nome fica abaixo do planeta na frente e acima dele atrás, sempre fora do título.
        const lx = Math.max(half[i] + 8, Math.min(W - half[i] - 8, x));
        const below = depth > 0;
        const was = s.side[i];
        s.side[i] = was === 0 || still ? (below ? 1 : -1) : Math.max(-1, Math.min(1, was + (below ? 1 : -1) * dt * 5));
        const down = s.side[i] > 0;
        const crosses = lx + half[i] > word.left - 6 && lx - half[i] < word.right + 6;
        const r = size / 2;
        const aim = down
          ? Math.max(y + r + 4, crosses && y + r + 4 > word.top - 24 ? word.bottom + 8 : -Infinity)
          : Math.min(y - r - 24, crosses && y - r < word.bottom + 8 ? word.top - 28 : Infinity);
        const flipped = was === 0 || was > 0 !== down;
        s.labelY[i] = flipped || s.drag || still ? aim : s.labelY[i] + (aim - s.labelY[i]) * Math.min(1, dt * 9);
        label.style.transform = `translate(${lx - half[i]}px, ${s.labelY[i]}px)`;
        label.style.opacity = String(Math.max(0, 1 - near * 1.6) * Math.abs(s.side[i]));
      });
    };

    const resize = new ResizeObserver(measure);
    resize.observe(box);
    measure();
    document.fonts?.ready.then(measure);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    seen.observe(box);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') choose(-1); };
    window.addEventListener('keydown', esc);
    return () => { resize.disconnect(); seen.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('keydown', esc); };
  }, [choose]);

  const down = (e: PointerEvent) => {
    const s = sim.current;
    s.moved = 0;
    if (s.sel >= 0 || e.button !== 0) return;
    s.drag = true;
    s.x = e.clientX;
  };
  const move = (e: PointerEvent) => {
    const s = sim.current;
    if (!s.drag) return;
    const dx = e.clientX - s.x;
    s.x = e.clientX;
    s.moved += Math.abs(dx);
    const turn = (-dx / stage.current!.clientWidth) * 3;
    s.angle += turn;
    s.speed = Math.max(-3, Math.min(3, turn * 45));
  };
  const up = () => { sim.current.drag = false; };
  const toggle = () => { sim.current.playing = !playing; setPlaying(!playing); };

  return (
    <div className={`system ${world ? 'has-world' : ''}`} ref={stage} style={{ '--world': world?.color ?? 'transparent' } as CSSProperties}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
      <Stars />
      <canvas className="system__lines" ref={lines} aria-hidden="true" />
      <h1 className="system__title"><span className="sr">Descubra a </span><span ref={title}>Cosmere</span></h1>

      <div role="group" aria-label="Mundos da Cosmere">
        {cosmos.map((w, i) => (
          <button key={w.id} type="button" className="system__planet" ref={(el) => { planets.current[i] = el; }}
            aria-label={`Conhecer ${w.name}`} aria-pressed={sel === i}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') sim.current.hover = i; }} onPointerLeave={() => { sim.current.hover = -1; }}
            onFocus={() => { sim.current.hover = i; }} onBlur={() => { sim.current.hover = -1; }}
            onClick={() => { if (sim.current.moved < 8) choose(i); }}>
            <canvas className="planet" style={{ '--world': w.color } as CSSProperties} aria-hidden="true" />
          </button>
        ))}
      </div>
      {cosmos.map((w, i) => <span key={w.id} className="system__label" ref={(el) => { labels.current[i] = el; }} aria-hidden="true">{w.name}</span>)}

      <div className="system__panel" aria-live="polite">
        {world && (
          <div key={world.id}>
            <h2>{world.name}</h2>
            <p>{world.teaser}</p>
            {book && (
              <div className="system__book">
                <img className="book" src={getThumb(book.id)} alt="" width={360} height={540} />
                <p>Comece por <strong>{book.title}</strong></p>
              </div>
            )}
            {world.to && <Link className="btn" to={world.to}>Explorar {world.name}</Link>}
          </div>
        )}
      </div>
      {world ? (
        <div className="system__nav">
          <button type="button" onClick={() => step(-1)} aria-label="Mundo anterior"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Próximo mundo"><ChevronRight aria-hidden="true" /></button>
          <button type="button" onClick={() => choose(-1)}><X aria-hidden="true" /> <span>Voltar ao sistema</span></button>
        </div>
      ) : (
        <div className="system__nav system__nav--idle">
          <p>Toque em um mundo ou arraste</p>
          <button type="button" onClick={toggle} aria-label={playing ? 'Pausar o movimento' : 'Retomar o movimento'}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
        </div>
      )}
    </div>
  );
}
