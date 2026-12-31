import { useNavigate } from 'react-router-dom';
import ReadingPathRow from '../components/ReadingPathRow';
import { readingPaths } from '../data/content';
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
        <p className="lead">Não existe uma única porta de entrada. Escolha o tipo de história que mais chama você.</p>
        <div className="paths">
          {readingPaths.map((path) => (
            <ReadingPathRow key={path.id} path={path} selected={selectedPath === path.id} onSelect={() => choosePath(path.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
