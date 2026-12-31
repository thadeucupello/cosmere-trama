import type { PlanetKind } from '../cosmos/renderer';
import type { PathId } from '../types';
import { books } from './books';

export interface Stop {
  planet: PlanetKind;
  /** Livro que abre ao tocar na parada; a capa vem da miniatura desse id. */
  bookId: string;
  label: string;
  /** Miniatura diferente do livro, quando a parada é um volume de um box. */
  thumb?: string;
}

/** Identifica o livro da parada, também quando ele é um volume de um box. */
export const stopId = (stop: Stop) => stop.thumb ?? stop.bookId;

/** Endereço do livro da parada, na página do mundo dele. */
export const linkTo = (stop: Stop) => {
  const world = books.find((b) => b.id === stop.bookId)!.world;
  return `/${world === 'secret-projects' ? 'projetos-secretos' : world}#${stop.bookId}`;
};

/** Pergunta que apresenta cada rota. */
export const routePrompt: Record<PathId, string> = {
  aventura: 'Quero a melhor porta de entrada',
  epico: 'Quero uma saga monumental',
  unico: 'Quero uma história completa em um só livro',
  completo: 'Quero percorrer a Cosmere inteira',
};

// Paradas de cada rota, na ordem de leitura. Paradas seguidas no mesmo mundo dividem o planeta.
export const routes: Record<PathId, Stop[]> = {
  aventura: [
    { planet: 'scadrial', bookId: 'mistborn-1', label: 'O Império Final' },
    { planet: 'scadrial', bookId: 'mistborn-2', label: 'O Poço da Ascensão' },
    { planet: 'scadrial', bookId: 'mistborn-3', label: 'O Herói das Eras' },
    { planet: 'nalthis', bookId: 'warbreaker', label: 'Warbreaker: O Sopro dos Deuses' },
    { planet: 'lumar', bookId: 'secret-project-1', label: 'Tress, a garota do Mar Esmeralda' },
  ],
  epico: [
    { planet: 'roshar', bookId: 'stormlight-1', label: 'O Caminho dos Reis' },
    { planet: 'roshar', bookId: 'stormlight-2', label: 'Palavras de Radiância' },
    { planet: 'roshar', bookId: 'stormlight-3', label: 'Sacramentadora' },
    { planet: 'roshar', bookId: 'stormlight-4', label: 'Ritmo da Guerra' },
    { planet: 'roshar', bookId: 'stormlight-5', label: 'Vento e Verdade' },
  ],
  unico: [
    { planet: 'nalthis', bookId: 'warbreaker', label: 'Warbreaker: O Sopro dos Deuses' },
    { planet: 'lumar', bookId: 'secret-project-1', label: 'Tress, a garota do Mar Esmeralda' },
    { planet: 'komashi', bookId: 'secret-project-2', label: 'Yumi e o Pintor de Pesadelos' },
    { planet: 'canticle', bookId: 'secret-project-4', label: 'O Homem Iluminado' },
  ],
  // Todos os livros da Cosmere publicados pela Trama. Os quatro de Wax & Wayne levam ao box,
  // que é a edição à venda. O Manual do Mago Frugal fica fora: não se passa na Cosmere.
  // Ordem: vídeo "Navigating the Cosmere" (Brandon Sanderson, 2024). História Secreta, depois de
  // Os Braceletes da Perdição, segue o aviso da página de Scadrial.
  completo: [
    { planet: 'scadrial', bookId: 'mistborn-1', label: 'O Império Final' },
    { planet: 'scadrial', bookId: 'mistborn-2', label: 'O Poço da Ascensão' },
    { planet: 'scadrial', bookId: 'mistborn-3', label: 'O Herói das Eras' },
    { planet: 'nalthis', bookId: 'warbreaker', label: 'Warbreaker: O Sopro dos Deuses' },
    { planet: 'lumar', bookId: 'secret-project-1', label: 'Tress, a garota do Mar Esmeralda' },
    { planet: 'roshar', bookId: 'stormlight-1', label: 'O Caminho dos Reis' },
    { planet: 'roshar', bookId: 'stormlight-2', label: 'Palavras de Radiância' },
    { planet: 'roshar', bookId: 'stormlight-3', label: 'Sacramentadora' },
    { planet: 'roshar', bookId: 'stormlight-4', label: 'Ritmo da Guerra' },
    { planet: 'canticle', bookId: 'secret-project-4', label: 'O Homem Iluminado' },
    { planet: 'roshar', bookId: 'stormlight-5', label: 'Vento e Verdade' },
    { planet: 'scadrial', bookId: 'mistborn-era2-box', thumb: 'mistborn-era2-1', label: 'A Liga da Lei' },
    { planet: 'scadrial', bookId: 'mistborn-era2-box', thumb: 'mistborn-era2-2', label: 'As Sombras de Si Mesmo' },
    { planet: 'scadrial', bookId: 'mistborn-era2-box', thumb: 'mistborn-era2-3', label: 'Os Braceletes da Perdição' },
    { planet: 'scadrial', bookId: 'mistborn-historia-secreta', label: 'Mistborn: História Secreta' },
    { planet: 'scadrial', bookId: 'mistborn-era2-box', thumb: 'mistborn-era2-4', label: 'O Metal Perdido' },
    { planet: 'komashi', bookId: 'secret-project-2', label: 'Yumi e o Pintor de Pesadelos' },
  ],
};
