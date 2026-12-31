import type { WorldId } from '../types';

// Cor simbólica de cada mundo, seguindo as sugestões atribuídas a Brandon Sanderson:
// Scadrial vermelho-ferrugem, Roshar marrom rochoso, Nalthis rosa/laranja (e Sel verde/azul-claro, em cosmos.ts).
export const worldColor: Record<WorldId, string> = {
  scadrial: '#a83c2a',
  roshar: '#8f6b48',
  nalthis: '#d1437c',
  'secret-projects': '#1f5f40',
};

export interface Poster {
  id: string;
  name: string;
  tagline: string;
  color: string;
  bookId: string;
  to: string;
  /** Largura do nome em "em" na Inter Black; faz o título ocupar a linha toda. */
  em: number;
}

// Os seis pôsteres de mundos da página inicial, na ordem em que aparecem.
export const posters: Poster[] = [
  { id: 'scadrial', name: 'Scadrial', tagline: 'Um mundo de cinzas e névoas', color: worldColor.scadrial, bookId: 'mistborn-1', to: '/scadrial', em: 4.86 },
  { id: 'roshar', name: 'Roshar', tagline: 'Um mundo varrido por tempestades', color: worldColor.roshar, bookId: 'stormlight-1', to: '/roshar', em: 4.05 },
  { id: 'nalthis', name: 'Nalthis', tagline: 'Uma magia feita de cores', color: worldColor.nalthis, bookId: 'warbreaker', to: '/nalthis', em: 4.12 },
  { id: 'lumar', name: 'Lumar', tagline: 'Mares de esporos coloridos', color: '#1f5f40', bookId: 'secret-project-1', to: '/projetos-secretos#secret-project-1', em: 3.48 },
  { id: 'komashi', name: 'Komashi', tagline: 'Pesadelos que ganham forma', color: '#0f4660', bookId: 'secret-project-2', to: '/projetos-secretos#secret-project-2', em: 4.6 },
  { id: 'canticle', name: 'Cântico', tagline: 'Onde a luz do sol é mortal', color: '#94161d', bookId: 'secret-project-4', to: '/projetos-secretos#secret-project-4', em: 4.46 },
];
