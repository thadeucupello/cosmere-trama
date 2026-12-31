import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { books } from '../data/books';
import { posters } from '../data/theme';
import Fit from '../ui/Fit';
import Planet from '../cosmos/Planet';
import type { PlanetKind } from '../cosmos/renderer';

export default function WorldPosters() {
  return (
    <section id="mundos" aria-label="Explorar os mundos">
      <div className="posters">
        {posters.map((p) => {
          const book = books.find((b) => b.id === p.bookId)!;
          return (
            <Link key={p.id} to={p.to} className="poster" style={{ '--world': p.color } as CSSProperties}>
              <span className="poster__tagline">{p.tagline}</span>
              <Fit as="h3" lines={[p.name]} em={p.em} />
              <Planet kind={p.id as PlanetKind} />
              <img className="book" src={book.cover} alt="" loading="lazy" width={720} height={1080} />
              <span className="poster__strip"><span>Comece por</span><strong>{book.title}</strong></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
