import type { Book } from '../types';
import BookPurchaseAction from './BookPurchaseAction';

export const statusLabel: Record<Book['status'], string> = {
  published: 'Publicado',
  preorder: 'Pré-venda',
  'coming-soon': 'Em breve',
};

export default function BookCard({ book, highlighted = false }: { book: Book; highlighted?: boolean }) {
  const flags = [
    highlighted && 'Seu primeiro livro',
    book.status !== 'published' && statusLabel[book.status],
    book.isPartOfCosmere === false && 'Fora da Cosmere',
    book.coverIsProvisional && 'Capa provisória',
  ].filter(Boolean);

  return (
    <article id={book.id} className={`book-card ${highlighted ? 'is-highlighted' : ''}`}>
      <div className="book-card__cover">
        {book.cover
          ? <img className="book" src={book.cover} alt={`Capa de ${book.title}`} loading="lazy" width={640} height={1010} />
          : <div className="book book--blank" role="img" aria-label={`Capa de ${book.title} ainda não disponível`}>{book.title}</div>}
      </div>
      <div className="book-card__body">
        {flags.length > 0 && <p className="book-card__flag">{flags.join(', ')}</p>}
        <h3>{book.title}</h3>
        {book.originalTitle && <p className="book-card__original" lang="en">{book.originalTitle}</p>}
        <p>{book.description}</p>
        <BookPurchaseAction book={book} />
      </div>
    </article>
  );
}
