import { useState } from 'react';
import type { Book } from '../types';
import { useRetailContext } from '../context/RetailContext';

interface Props {
  book: Book;
  compact?: boolean;
}

export default function BookPurchaseAction({ book, compact = false }: Props) {
  const retail = useRetailContext();
  const [open, setOpen] = useState(false);

  // Título anunciado, ainda sem venda: o selo "Em breve" já informa.
  if (book.status === 'coming-soon') return null;

  if (retail.isRetailMode) {
    return (
      <div className={`retail-purchase ${compact ? 'retail-purchase--compact' : ''}`}>
        <button
          type="button"
          className={compact ? 'retail-purchase__link' : 'btn book-card__action'}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          Quero este livro
        </button>

        {open && (
          <div className="retail-purchase__panel" role="status">
            <strong>Quero este livro</strong>
            <p>Procure este título nesta livraria ou mostre esta tela a um atendente.</p>
          </div>
        )}
      </div>
    );
  }

  if (!book.purchaseUrl) {
    return compact
      ? <small>Link oficial em preparação.</small>
      : <p className="book-card__pending-note">Link oficial em preparação.</p>;
  }

  return (
    <a
      href={book.purchaseUrl}
      className={compact ? undefined : 'btn book-card__action'}
      target="_blank"
      rel="noreferrer"
    >
      Ver na loja da Trama
    </a>
  );
}
