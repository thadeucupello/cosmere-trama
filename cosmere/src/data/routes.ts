import type { PlanetKind } from '../cosmos/renderer';
import type { PathId } from '../types';

export interface Stop {
  planet: PlanetKind;
  /** Livro que abre ao tocar na parada; a capa vem da miniatura desse id. */
  bookId: string;
  label: string;
  /** Miniatura diferente do livro, quando a parada é uma coleção. */
  thumb?: string;
}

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
  completo: [
    { planet: 'scadrial', bookId: 'mistborn-box-trilogia-original', thumb: 'mistborn-1', label: 'Mistborn: a Trilogia Original' },
    { planet: 'nalthis', bookId: 'warbreaker', label: 'Warbreaker: O Sopro dos Deuses' },
    { planet: 'roshar', bookId: 'stormlight-1', label: 'Relatos da Guerra das Tempestades, volumes 1 a 4' },
    { planet: 'scadrial', bookId: 'mistborn-era2-box', label: 'Mistborn: Era Dois' },
    { planet: 'scadrial', bookId: 'mistborn-historia-secreta', label: 'Mistborn: História Secreta' },
    { planet: 'lumar', bookId: 'secret-project-1', label: 'Projetos Secretos' },
    { planet: 'roshar', bookId: 'stormlight-5', label: 'Vento e Verdade' },
  ],
};
