// Páginas das edições da Trama, conforme a loja da editora (Tress: ficha da Martins Fontes Paulista).
const pages: Record<string, number> = {
  'mistborn-1': 716,
  'mistborn-2': 856,
  'mistborn-3': 800,
  'mistborn-historia-secreta': 184,
  'mistborn-era2-1': 344,
  'mistborn-era2-2': 408,
  'mistborn-era2-3': 464,
  'mistborn-era2-4': 616,
  'stormlight-1': 1240,
  'stormlight-2': 1392,
  'stormlight-3': 1536,
  'stormlight-4': 1408,
  'stormlight-5': 1608, // dois volumes: 820 e 788
  warbreaker: 692,
  'secret-project-1': 440,
  'secret-project-2': 552,
  'secret-project-4': 416,
};

/** Ritmo usado na estimativa de horas. */
export const PAGES_PER_HOUR = 40;

/** Total de páginas e horas aproximadas de uma lista de livros, já escritos para a tela. */
export function readingTotal(ids: string[]) {
  const total = ids.reduce((sum, id) => sum + (pages[id] ?? 0), 0);
  const br = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  return { pages: br(total), hours: br(Math.round(total / PAGES_PER_HOUR)) };
}
