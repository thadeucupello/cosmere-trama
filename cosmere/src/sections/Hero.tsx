import { Link } from 'react-router-dom';
import CosmereSystem from '../cosmos/CosmereSystem';

export default function Hero() {
  return (
    <section id="hero" className="band--black home-hero" aria-label="Abertura">
      <CosmereSystem />
      <div className="wrap home-hero__foot">
        <p>Cada saga de Brandon Sanderson acontece em um mundo diferente. Todas podem ser lidas sozinhas. Juntas, elas contam algo maior.</p>
        <div className="actions">
          <a className="btn" href="#caminho">Descubra por onde começar</a>
          <Link className="btn btn--line" to="/biblioteca">Ver todos os livros</Link>
        </div>
      </div>
    </section>
  );
}
