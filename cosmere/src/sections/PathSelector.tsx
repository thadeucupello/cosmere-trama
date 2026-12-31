import { useNavigate } from 'react-router-dom';
import QuizInvite from '../components/QuizInvite';
import RouteMap from '../cosmos/RouteMap';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PathId } from '../types';

export default function PathSelector() {
  const [selectedPath, setSelectedPath] = useLocalStorage<PathId | null>('cosmere:selected-path', null);
  const navigate = useNavigate();

  const choosePath = (pathId: PathId) => {
    // Grava antes de navegar: esta página é desmontada antes do efeito do hook rodar.
    try {
      window.localStorage.setItem('cosmere:selected-path', JSON.stringify(pathId));
    } catch {
      // A navegação continua mesmo quando o armazenamento do navegador está indisponível.
    }
    setSelectedPath(pathId);
    navigate('/jornada');
  };

  return (
    <section id="caminho" className="band band--paper" aria-label="Por onde você quer começar">
      <div className="wrap">
        <h2 className="title title--xl">Por onde você quer começar?</h2>
        <p className="lead">Não existe uma única porta de entrada. Escolha uma rota e veja por quais mundos ela passa.</p>
        <QuizInvite />
      </div>
      <RouteMap selected={selectedPath} onSelect={choosePath} />
    </section>
  );
}
