import { useNavigate } from 'react-router-dom';
import QuizInvite from '../components/QuizInvite';
import RouteMap from '../cosmos/RouteMap';
import { readingPaths } from '../data/content';
import { PAGES_PER_HOUR } from '../data/pages';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePageMeta } from '../hooks/usePageMeta';
import type { PathId } from '../types';
import Fit from '../ui/Fit';

export default function ReadingJourney() {
  const [selectedPath, setSelectedPath] = useLocalStorage<PathId | null>('cosmere:selected-path', null);
  const navigate = useNavigate();
  const selectedRoute = readingPaths.find((path) => path.id === selectedPath);

  usePageMeta(
    'Sua Jornada | Descubra a Cosmere — Editora Trama',
    'Escolha sua trilha de leitura recomendada para começar no universo de Brandon Sanderson.'
  );

  return (
    <div id="jornada">
      <header className="band band--black page-head"><div className="wrap">
        <p className="tagline">Toda leitura começa com uma escolha</p>
        <Fit lines={['Jornada']} em={4.76} prefix="Sua" />
        <p className="lead">Não existe uma ordem obrigatória para descobrir a Cosmere. Escolha a rota que combina com o tipo de história que você quer viver agora.</p>
        <QuizInvite />
      </div></header>

      {selectedRoute && (
        <section className="band band--yellow chosen" aria-live="polite"><div className="wrap">
          <div>
            <h2 className="title">Sua jornada foi escolhida. Comece por {selectedRoute.firstBook}.</h2>
          </div>
          <div className="actions">
            <button type="button" className="btn" onClick={() => navigate('/biblioteca')}>Encontrar o livro</button>
            <button type="button" className="btn btn--line" onClick={() => setSelectedPath(null)}>Escolher outra rota</button>
          </div>
        </div></section>
      )}

      <section className="band band--paper route-band">
        <div id="reading-routes">
          <RouteMap selected={selectedPath} onSelect={(id) => { setSelectedPath(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        </div>
        <div className="wrap">
        <div className="notice">
          <strong>As conexões aparecem durante o caminho.</strong>
          <p>
            Você não precisa conhecer toda a Cosmere para aproveitar cada história. Mas, quanto mais mundos visitar,
            mais detalhes começará a reconhecer. Personagens, objetos e acontecimentos atravessam essas páginas de
            maneiras nem sempre evidentes.
          </p>
          <p>Estas rotas são convites, não regras. Cada série conta uma história própria e pode ser lida separadamente.</p>
          <p>As páginas são das edições da Trama. As horas são uma estimativa, no ritmo de {PAGES_PER_HOUR} páginas por hora.</p>
        </div>
      </div></section>
    </div>
  );
}
