import { Link } from 'react-router-dom';
import { campaignHighlight } from '../data/content';
import { books } from '../data/books';

const book = books.find((b) => b.id === campaignHighlight.bookId);

/** Faixa de lançamento. Texto e livro em destaque: data/content.ts. */
export default function LaunchSpotlight() {
  if (!book) return null;
  return (
    <section className="band--yellow launch" aria-label="Lançamento">
      <div className="wrap">
        <img className="book" src={book.cover} alt={`Capa de ${book.title}`} width={720} height={1077} />
        <div>
          <h2 className="title title--xl">{campaignHighlight.headline}</h2>
          <p className="lead">{campaignHighlight.description}</p>
          <div className="actions">
            <Link className="btn" to={`/biblioteca#${book.id}`}>Conhecer o livro</Link>
            <Link className="btn btn--line" to="/roshar">Começar a saga do início</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
