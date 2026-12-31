import type { CSSProperties, ReactNode, RefObject } from 'react';
import { Link } from 'react-router-dom';
import { books, getBooksByWorld } from '../data/books';
import { worldColor } from '../data/theme';
import { useMarkExplored } from '../hooks/useMarkExplored';
import type { WorldId } from '../types';
import Fit from './Fit';
import Planet from '../cosmos/Planet';
import Stars from '../cosmos/Stars';
import type { Light, PlanetKind } from '../cosmos/renderer';

const horizon: Light = [0.15, 0.95, 0.12];

interface Props {
  world: WorldId;
  anchor: string;
  lines: string[];
  em: number;
  tagline: string;
  subtitle: string;
  series: string;
  startId: string;
  coverIds: string[];
  intro: ReactNode;
  magicTitle?: string;
  magic?: { title: string; description: string }[];
  next: { to: string; label: string; color: string };
  children: ReactNode;
}

const cover = (id: string) => books.find((b) => b.id === id)!;

export default function WorldPage(p: Props) {
  const ref = useMarkExplored(p.world);
  const start = cover(p.startId);
  const total = getBooksByWorld(p.world).length;

  return (
    <div id={p.anchor} className="world" style={{ '--world': worldColor[p.world] } as CSSProperties}>
      <header className="poster-hero band--black" ref={ref as RefObject<HTMLElement>}>
        <Stars />
        <Planet kind={p.world === 'secret-projects' ? 'lumar' : p.world as PlanetKind} className="poster-hero__planet" light={horizon} max={1400} />
        {p.world === 'secret-projects' && <><Planet kind="komashi" className="poster-hero__moon poster-hero__moon--a" /><Planet kind="canticle" className="poster-hero__moon poster-hero__moon--b" /></>}
        <div className="wrap">
          <p className="tagline">{p.tagline}</p>
          <Fit lines={p.lines} em={p.em} />
          <div className="poster-hero__body">
            <div className={`poster-hero__covers poster-hero__covers--${p.coverIds.length}`}>
              {p.coverIds.map((id) => <img key={id} className="book" src={cover(id).cover} alt={`Capa de ${cover(id).title}`} width={720} height={1080} />)}
            </div>
            <p className="poster-hero__lead">{p.subtitle}</p>
            <div className="poster-hero__start">
              <p>Comece por</p>
              <strong>{start.title}</strong>
              <a className="btn" href="#livros">Ver os livros</a>
            </div>
          </div>
        </div>
        <div className="strip"><span>{p.series}</span><span>{total} {total === 1 ? 'título' : 'títulos'} pela Trama</span><Link to="/#mundos">Todos os mundos</Link></div>
      </header>

      <section className="band band--paper"><div className="wrap prose-lead">{p.intro}</div></section>

      {p.magic && (
        <section className="band band--world">
          <div className="wrap">
            <h2 className="title">{p.magicTitle}</h2>
            <dl className="powers">
              {p.magic.map((m) => <div key={m.title}><dt>{m.title}</dt><dd>{m.description}</dd></div>)}
            </dl>
          </div>
        </section>
      )}

      <div id="livros">{p.children}</div>

      <Link className="next-world" to={p.next.to} style={{ '--world': p.next.color } as CSSProperties}>
        <span>Continue a viagem</span><strong>{p.next.label}</strong>
      </Link>
    </div>
  );
}

/** Uma série dentro da página do mundo: texto de apresentação e livros. */
export function Series({ title, text, children }: { title: string; text?: ReactNode; children: ReactNode }) {
  return (
    <section className="band band--paper series">
      <div className="wrap">
        <div className="series__head"><h2 className="title">{title}</h2>{text && <div className="prose">{text}</div>}</div>
        {children}
      </div>
    </section>
  );
}
