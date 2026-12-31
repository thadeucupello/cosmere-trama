import type { PlanetKind } from '../cosmos/renderer';
import { orbitCompanionWorlds, worlds } from './worlds';
import { posters } from './theme';

export interface CosmosWorld {
  id: PlanetKind;
  name: string;
  teaser: string;
  color: string;
  bookId?: string;
  to?: string;
  /** Distância do centro (0 a 1) e tamanho relativo no sistema. */
  orbit: number;
  size: number;
}

const teaser = (id: string) => [...worlds, ...orbitCompanionWorlds].find((w) => w.id === id)!.teaser;
const place: Record<string, [number, number]> = {
  scadrial: [0.8, 1.2], roshar: [1, 1.45], nalthis: [0.72, 1.05], lumar: [0.95, 1.1], komashi: [0.78, 0.85], canticle: [1, 0.75],
};

// Os sete mundos do sistema interativo da abertura.
export const cosmos: CosmosWorld[] = [
  ...posters.map((p) => ({
    id: p.id as PlanetKind, name: p.name, teaser: teaser(p.id), color: p.color, bookId: p.bookId, to: p.to,
    orbit: place[p.id][0], size: place[p.id][1],
  })),
  { id: 'sel', name: 'Sel', teaser: teaser('sel'), color: '#b98a35', orbit: 0.86, size: 0.95 },
];
