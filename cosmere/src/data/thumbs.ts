// Miniaturas leves (360 px, WebP) das capas usadas na página inicial.
// O nome do arquivo é o `id` do livro em books.ts, ex.: thumbs/mistborn-1.webp
const files = import.meta.glob('../assets/books/thumbs/*.webp', { eager: true, import: 'default' }) as Record<string, string>;

export const getThumb = (bookId: string): string | undefined => files[`../assets/books/thumbs/${bookId}.webp`];
