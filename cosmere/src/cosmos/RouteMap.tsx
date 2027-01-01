import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { readingPaths } from '../data/content';
import { MIN } from '../data/battle';
import { cosmos } from '../data/cosmos';
import { linkTo, routePrompt, routes, stopId, type Stop } from '../data/routes';
import { readingTotal } from '../data/pages';
import { getThumb } from '../data/thumbs';
import ShareJourney from '../components/ShareJourney';
import { useRead } from '../hooks/useRead';
import type { PathId } from '../types';
import Planet from './Planet';
import { prefersStill } from './renderer';
import Stars from './Stars';

interface Props { selected: PathId | null; onSelect: (id: PathId) => void }

/**
 * Posição das paradas: onda na horizontal em telas largas, zigue-zague vertical no celular.
 * Rotas longas viram várias faixas, percorridas em serpentina (a segunda volta da direita para a esquerda).
 */
function layout(stops: Stop[], W: number) {
  const phone = W < 760;
  const n = stops.length;
  const row = 196;
  const lanes = phone ? 1 : Math.ceil(n / (n > 7 ? (W < 1100 ? 4 : 6) : n));
  const perLane = Math.ceil(n / lanes);
  const laneH = lanes > 1 ? 490 : Math.min(640, Math.max(570, W * 0.42));
  const H = phone ? row * n + 24 : laneH * lanes;
  const laneOf = (i: number) => (phone ? 0 : Math.floor(i / perLane));
  const inLane = (lane: number) => Math.min(perLane, n - lane * perLane);
  const cover = phone ? 88 : Math.min(150, (W / perLane) * 0.52);
  const points = stops.map((_, i) => {
    if (phone) return { x: W * (i % 2 ? 0.7 : 0.3), y: row * (i + 0.5) + 12 };
    const lane = laneOf(i);
    const step = (i % perLane) + 0.5;
    const along = step / inLane(lane);
    const wave = lanes > 1 ? (i % 2 ? 0.5 : 0.36) : (i % 2 ? 0.55 : 0.34);
    return { x: W * (lane % 2 ? 1 - along : along), y: laneH * (lane + wave) };
  });

  const planets: { kind: Stop['planet']; x: number; y: number; size: number; key: string; ids: string[] }[] = [];
  for (let i = 0; i < n;) {
    let j = i;
    while (j + 1 < n && stops[j + 1].planet === stops[i].planet && laneOf(j + 1) === laneOf(i)) j += 1;
    const group = points.slice(i, j + 1);
    const count = group.length;
    planets.push({
      kind: stops[i].planet,
      key: `${stops[i].planet}-${i}`,
      ids: stops.slice(i, j + 1).map(stopId),
      x: count > 1 && phone ? W / 2 : group.reduce((s, p) => s + p.x, 0) / count,
      y: group.reduce((s, p) => s + p.y, 0) / count,
      size: phone ? Math.min(W * 1.15, count > 1 ? row * count * 0.98 : 205) : Math.min(laneH * 1.12, (W / inLane(laneOf(i))) * (count > 1 ? count * 0.92 : 1.1)),
    });
    // Uma saga inteira no mesmo mundo: o planeta vira o horizonte de todas as paradas.
    if (count === n && count > 3 && !phone) {
      const world = planets[planets.length - 1];
      world.size = W * 1.12;
      world.y = world.size / 2 + H * 0.07;
    }
    i = j + 1;
  }

  const parts = points.map((p, i) => {
    if (!i) return '';
    const q = points[i - 1];
    // Troca de faixa: a linha faz a curva pela borda, sem cruzar as capas.
    if (laneOf(i) !== laneOf(i - 1)) {
      const edge = laneOf(i) % 2 ? W * 1.02 : -W * 0.02;
      return `C${edge} ${q.y} ${edge} ${p.y} ${p.x} ${p.y}`;
    }
    return phone
      ? `C${q.x} ${(q.y + p.y) / 2} ${p.x} ${(q.y + p.y) / 2} ${p.x} ${p.y}`
      : `C${(q.x + p.x) / 2} ${q.y} ${(q.x + p.x) / 2} ${p.y} ${p.x} ${p.y}`;
  });
  const line = `M${points[0].x} ${points[0].y}${parts.join('')}`;
  // Um trecho por livro: sai da parada anterior e chega na atual.
  const legs = parts.map((part, i) => (i ? `M${points[i - 1].x} ${points[i - 1].y}${part}` : ''));
  return { H, cover, points, planets, line, legs, phone };
}

const Check = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

/** Rota pedida no endereço, ex.: /jornada?rota=completo (usado no link divulgado). */
const routeInAddress = () => {
  const id = new URLSearchParams(window.location.search).get('rota');
  return Object.keys(routes).includes(id ?? '') ? (id as PathId) : null;
};

/** Escolha da jornada: cada rota liga os planetas, e cada livro é uma parada. */
export default function RouteMap({ selected, onSelect }: Props) {
  const [view, setView] = useState<PathId>(() => routeInAddress() ?? selected ?? 'aventura');
  const [width, setWidth] = useState(0);
  const map = useRef<HTMLDivElement>(null);
  const path = readingPaths.find((p) => p.id === view)!;
  const stops = routes[view];
  const chosen = selected === view;
  const { read, toggle } = useRead();
  const [sharing, setSharing] = useState(false);
  const done = stops.filter((s) => read.includes(stopId(s))).length;
  const total = readingTotal(stops.map(stopId).filter((id) => read.includes(id)));
  const next = stops.find((s) => !read.includes(stopId(s)));

  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    resize.observe(map.current!);
    return () => resize.disconnect();
  }, []);

  const plan = width ? layout(stops, width) : null;

  return (
    <div className="route">
      <div className="route__tabs" role="group" aria-label="Escolha uma rota">
        {readingPaths.map((p) => (
          <button key={p.id} type="button" aria-pressed={view === p.id} onClick={() => setView(p.id)}>
            {routePrompt[p.id]}{selected === p.id && <span> (sua jornada)</span>}
          </button>
        ))}
      </div>

      <div className="route__progress">
        <div aria-live="polite">
          {done === 0
            ? <p><strong>Já leu algum?</strong> <span>Toque em “Já li” e acenda os planetas do seu mapa.</span></p>
            : <p><strong>{done} de {stops.length} livros</strong> <span className="route__pages">{total.pages} páginas<em>, cerca de {total.hours} horas</em></span> <span>{next ? `Próximo: ${next.label}` : 'Você completou esta jornada.'}</span></p>}
        </div>
        {done > 0 && <button type="button" className="btn" onClick={() => setSharing(true)}>Compartilhar</button>}
        <i style={{ width: `${(done / stops.length) * 100}%` }} />
      </div>
      {sharing && <ShareJourney stops={stops} read={read} onClose={() => setSharing(false)} />}

      <div className="route__map" ref={map} style={{ height: plan?.H ?? 560 }}>
        <Stars />
        {plan && (
          <div key={view}>
            {plan.planets.map((p) => (
              <div key={p.key} className="route__planet" style={{ left: p.x, top: p.y, width: p.size * 1.25, '--lit': done ? 0.22 + (0.78 * p.ids.filter((id) => read.includes(id)).length) / p.ids.length : 1 } as CSSProperties}><Planet kind={p.kind} max={p.size > 760 ? 1300 : 760} light={[-0.6, 0.65, 0.35]} /></div>
            ))}
            <svg className="route__line" width={width} height={plan.H} aria-hidden="true">
              <path className="route__track" d={plan.line} />
              {done === 0
                ? <path className="route__trail" d={plan.line} pathLength={1} />
                : plan.legs.map((leg, i) => i > 0 && read.includes(stopId(stops[i - 1])) && <path key={stops[i].label} className="route__trail" d={leg} pathLength={1} />)}
              {done === 0 && !prefersStill() && <circle r="6"><animateMotion dur={`${stops.length * 2.6}s`} repeatCount="indefinite" path={plan.line} /></circle>}
            </svg>
            <ol>
              {stops.map((stop, i) => (
                <li key={stop.label} className={`route__stop ${plan.phone ? (i % 2 ? 'is-right' : 'is-left') : ''}`}
                  style={{ left: plan.points[i].x, top: plan.points[i].y, width: plan.cover, animationDelay: `${0.15 + Math.min(i, 7) * 0.16}s` }}>
                  <Link to={linkTo(stop)}>
                    <img className="book" src={getThumb(stopId(stop))} alt={stop.label} width={360} height={540} />
                    {read.includes(stopId(stop)) && <Check className="route__check" />}
                  </Link>
                  <div className="route__name">
                    <Link to={linkTo(stop)} tabIndex={-1}>
                      <small>{i + 1}. {cosmos.find((w) => w.id === stop.planet)!.name}</small>
                      <strong>{stop.label}</strong>
                    </Link>
                    <button type="button" className="route__read" aria-pressed={read.includes(stopId(stop))} aria-label={`Já li ${stop.label}`} onClick={() => toggle(stopId(stop))}>
                      {read.includes(stopId(stop)) && <Check />}Já li
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <div className="route__foot" aria-live="polite">
        <div>
          <h3>{path.title}</h3>
          <p>{path.tagline} São {stops.length} livros. Primeiro livro: <strong>{path.firstBook}</strong>.</p>
        </div>
        <button type="button" className="btn" onClick={() => onSelect(view)} aria-pressed={chosen}>{chosen ? 'Jornada escolhida' : 'Escolher esta jornada'}</button>
      </div>
      {read.length >= MIN && (
        <div className="route__foot">
          <div>
            <h3>Qual deles é o seu favorito?</h3>
            <p>Coloque os livros que você já leu frente a frente e descubra o seu campeão.</p>
          </div>
          <Link className="btn btn--line" to="/batalha">Batalha dos Livros</Link>
        </div>
      )}
    </div>
  );
}
