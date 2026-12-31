import { Link } from 'react-router-dom';
import { posters } from '../data/theme';
import { getThumb } from '../data/thumbs';
import { books } from '../data/books';
import Fit from '../ui/Fit';

export default function Hero() {
  return (
    <section id="hero" className="band--navy home-hero" aria-label="Abertura">
      <div className="wrap">
        <p className="tagline">Um universo, vários mundos</p>
        <Fit lines={['Cosmere']} em={4.72} prefix="Descubra a" />
        <ul className="home-hero__books">
          {posters.map((p) => (
            <li key={p.id}><Link to={p.to}>
              <img className="book" src={getThumb(p.bookId)} alt={`${books.find((b) => b.id === p.bookId)?.title}: conhecer ${p.name}`} width={360} height={568} />
            </Link></li>
          ))}
        </ul>
        <div className="home-hero__foot">
          <p>Cada saga de Brandon Sanderson acontece em um mundo diferente. Todas podem ser lidas sozinhas. Juntas, elas contam algo maior.</p>
          <div className="actions">
            <a className="btn" href="#caminho">Descubra por onde começar</a>
            <Link className="btn btn--line" to="/biblioteca">Ver todos os livros</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
