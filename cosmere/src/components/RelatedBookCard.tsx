import type { Book } from '../types';
import Availability from './Availability';

export default function RelatedBookCard({ book }: { book: Book }) {
  return (
    <article className="book-card">
      <div className="book-card__cover">
        {book.cover && <img className="book" src={book.cover} alt={`Capa de ${book.title}`} loading="lazy" width={640} height={1010} />}
      </div>
      <div className="book-card__body"><h3>{book.title}</h3><p>{book.series}</p><Availability book={book} /></div>
    </article>
  );
}
