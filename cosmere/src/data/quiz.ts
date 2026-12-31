import { books } from './books';
import { routes, stopId, type Stop } from './routes';

/** Uma trilha é uma história com ordem própria. O teste escolhe a trilha e indica o primeiro livro dela que a pessoa ainda não leu. */
interface Track {
  ids: string[];
  /** Livro que precisa vir antes, para não estragar surpresas. */
  after?: string;
  /** Por que esta história combina com as respostas. */
  why: string;
}

export const tracks = {
  mistborn: { ids: ['mistborn-1', 'mistborn-2', 'mistborn-3'], why: 'Um golpe impossível, uma magia feita de metais e uma trilogia que recompensa cada detalhe.' },
  roshar: { ids: ['stormlight-1', 'stormlight-2', 'stormlight-3', 'stormlight-4', 'stormlight-5'], why: 'Uma saga enorme, com guerras, juramentos e um mundo inteiro para habitar sem pressa.' },
  nalthis: { ids: ['warbreaker'], why: 'Intriga de palácio, deuses e uma magia feita de cores, em uma história completa.' },
  tress: { ids: ['secret-project-1'], why: 'Uma aventura encantada com piratas, humor e uma heroína fácil de amar, completa em um só livro.' },
  yumi: { ids: ['secret-project-2'], why: 'Um romance delicado sobre arte, dever e duas pessoas aprendendo a enxergar uma à outra.' },
  iluminado: { ids: ['secret-project-4'], after: 'stormlight-4', why: 'Uma fuga sem descanso, rápida e tensa, que rende muito mais para quem já passou por Roshar.' },
  wax: { ids: ['mistborn-era2-1', 'mistborn-era2-2', 'mistborn-era2-3', 'mistborn-historia-secreta', 'mistborn-era2-4'], after: 'mistborn-3', why: 'Investigação, tiroteio e bom humor em uma Scadrial que mudou muito desde a primeira trilogia.' },
} satisfies Record<string, Track>;

export type TrackId = keyof typeof tracks;
type Points = Partial<Record<TrackId, number>>;

export const questions: { title: string; options: { label: string; points: Points }[] }[] = [
  {
    title: 'Que história te chama agora?',
    options: [
      { label: 'Um golpe impossível contra um império', points: { mistborn: 5, wax: 3 } },
      { label: 'Uma guerra que decide o destino de um mundo', points: { roshar: 5, mistborn: 2, iluminado: 1 } },
      { label: 'Segredos de palácio, deuses e magia', points: { nalthis: 5, yumi: 1, mistborn: 1 } },
      { label: 'Uma viagem encantada, com coração', points: { tress: 4, yumi: 4, nalthis: 1 } },
      { label: 'Perseguição e ação sem descanso', points: { iluminado: 5, wax: 4, mistborn: 3 } },
    ],
  },
  {
    title: 'Quanto tempo você quer passar lá?',
    options: [
      { label: 'Um livro, com começo, meio e fim', points: { nalthis: 3, tress: 3, yumi: 3, iluminado: 3 } },
      { label: 'Uma série para acompanhar', points: { mistborn: 3, wax: 3, roshar: 1 } },
      { label: 'O máximo de páginas possível', points: { roshar: 4, mistborn: 1, wax: 1 } },
    ],
  },
  {
    title: 'E qual é o clima?',
    options: [
      { label: 'Leve e divertido', points: { tress: 3, wax: 2, nalthis: 1 } },
      { label: 'Romântico e emocionante', points: { yumi: 3, nalthis: 2, tress: 1 } },
      { label: 'Sombrio e tenso', points: { mistborn: 3, iluminado: 3, roshar: 1 } },
      { label: 'Grandioso', points: { roshar: 3, mistborn: 1, nalthis: 1 } },
    ],
  },
];

export const allStops = routes.completo;
const stopOf = (id: string) => allStops.find((s) => stopId(s) === id)!;

export interface Pick { track: TrackId; stop: Stop; reason: string; started: boolean }

/** Indicações da melhor para a pior, sem repetir o que já foi lido nem pular a ordem de uma série. */
export function recommend(answers: number[], read: string[]): Pick[] {
  return (Object.keys(tracks) as TrackId[])
    .map((id, order) => {
      const track: Track = tracks[id];
      const before = track.ids.filter((book) => read.includes(book));
      const next = track.ids.find((book) => !read.includes(book));
      const open = !track.after || read.includes(track.after) || before.length > 0;
      const points = answers.reduce((sum, option, q) => sum + (questions[q]?.options[option]?.points[id] ?? 0), 0);
      return { id, next, open, order, started: before.length > 0, why: track.why, score: points + (before.length ? 1.5 : 0) };
    })
    .filter((t) => t.open && t.next)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((t) => ({
      track: t.id,
      stop: stopOf(t.next!),
      started: t.started,
      reason: t.started ? 'Você já começou esta história, e este é o próximo passo dela.' : t.why,
    }));
}

export const bookOf = (stop: Stop) => books.find((b) => b.id === stopId(stop))!;
