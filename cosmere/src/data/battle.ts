import { allStops } from './quiz';
import { stopId, type Stop } from './routes';

export const MIN = 2;
export const MAX = 8;

export function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Até 8 livros sorteados entre os já lidos. */
export const drawFighters = (read: string[]) => shuffle(allStops.map(stopId).filter((id) => read.includes(id))).slice(0, MAX);

interface Duel { winner: Stop; loser: Stop }
export interface Battle { duel?: [Stop, Stop]; champion?: Stop; podium: Stop[]; wins: number }

/**
 * Situação da batalha depois das escolhas feitas (0 = esquerda, 1 = direita). Os dois primeiros
 * da fila duelam e quem vence volta para o fim dela: com 8 livros, são quartas, semifinal e final.
 */
export function playBattle(fighters: Stop[], choices: number[]): Battle {
  const queue = [...fighters];
  const duels: Duel[] = choices.map((side) => {
    const pair = queue.splice(0, 2);
    queue.push(pair[side]);
    return { winner: pair[side], loser: pair[1 - side] };
  });
  if (queue.length > 1) return { duel: [queue[0], queue[1]], podium: [], wins: 0 };

  const champion = queue[0];
  const second = duels[duels.length - 1].loser;
  // Terceiro lugar: quem caiu para o campeão antes da final ou, se ele foi direto, quem caiu para o vice.
  const before = duels.slice(0, -1).reverse();
  const third = (before.slice(0, 2).find((d) => d.winner === champion) ?? before[0])?.loser;
  return { champion, podium: third ? [second, third] : [second], wins: duels.filter((d) => d.winner === champion).length };
}
