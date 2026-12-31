import type { Book } from '../types';

/** O site não vende nem leva a uma loja: só informa que o livro já saiu. */
export default function Availability({ book }: { book: Book }) {
  if (book.status !== 'published') return null;
  return <p className="book-card__available">Disponível nas livrarias</p>;
}
