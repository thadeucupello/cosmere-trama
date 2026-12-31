import { Link } from 'react-router-dom';
import Planet from '../cosmos/Planet';
import type { PlanetKind } from '../cosmos/renderer';

const planets: PlanetKind[] = ['scadrial', 'lumar', 'komashi'];

/** Convite para o teste, logo depois da abertura da página inicial. */
export default function QuizBand() {
  return (
    <section className="quiz-band" aria-labelledby="quiz-band-title">
      <div className="wrap">
        <div>
          <h2 id="quiz-band-title" className="title title--xl">Qual é o seu próximo livro?</h2>
          <p className="lead">Responda a três perguntas e descubra para qual mundo você vai agora.</p>
          <Link className="btn" to="/proximo-livro">Descobrir</Link>
        </div>
        <div className="quiz-band__planets" aria-hidden="true">{planets.map((kind) => <Planet key={kind} kind={kind} max={480} />)}</div>
      </div>
    </section>
  );
}
