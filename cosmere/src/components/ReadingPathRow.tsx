import { getThumb } from '../data/thumbs';
import type { PathId, ReadingPath } from '../types';

// Capas de cada rota, na ordem de leitura. A primeira é o ponto de partida.
const pathCovers: Record<PathId, string[]> = {
  aventura: ['mistborn-1', 'mistborn-2', 'mistborn-3', 'warbreaker', 'secret-project-1'],
  epico: ['stormlight-1', 'stormlight-2', 'stormlight-3', 'stormlight-4', 'stormlight-5'],
  unico: ['warbreaker', 'secret-project-1', 'secret-project-2', 'secret-project-4'],
  completo: ['mistborn-1', 'warbreaker', 'stormlight-1', 'mistborn-era2-box', 'secret-project-1', 'stormlight-5'],
};

const prompt: Record<PathId, string> = {
  aventura: 'Quero a melhor porta de entrada',
  epico: 'Quero uma saga monumental',
  unico: 'Quero uma história completa em um só livro',
  completo: 'Quero percorrer a Cosmere inteira',
};

interface Props { path: ReadingPath; selected: boolean; onSelect: () => void; showSteps?: boolean }

export default function ReadingPathRow({ path, selected, onSelect, showSteps = false }: Props) {
  return (
    <article className={`path ${selected ? 'is-selected' : ''}`}>
      <div className="path__copy">
        <h3>{prompt[path.id]}</h3>
        <p>{path.tagline}</p>
        <p className="path__first">Primeiro livro: <strong>{path.firstBook}</strong></p>
        <button type="button" className="btn" onClick={onSelect} aria-pressed={selected}>
          {selected ? 'Jornada escolhida' : 'Escolher esta jornada'}
        </button>
      </div>
      <div className="path__covers" aria-hidden="true">
        {pathCovers[path.id].map((id) => <img key={id} className="book" src={getThumb(id)} alt="" width={360} height={568} loading="lazy" />)}
      </div>
      {showSteps && <ol className="path__steps">{path.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
    </article>
  );
}
