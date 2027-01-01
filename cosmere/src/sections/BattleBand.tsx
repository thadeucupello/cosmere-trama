import { Link } from 'react-router-dom';
import Planet from '../cosmos/Planet';
import { getThumb } from '../data/thumbs';

/** Convite para a Batalha dos Livros, logo depois do convite para o teste. */
export default function BattleBand() {
  return (
    <section className="quiz-band battle-band" aria-labelledby="battle-band-title">
      <div className="wrap">
        <div className="battle-band__pair" aria-hidden="true">
          <span><Planet kind="scadrial" max={480} /><img className="book" src={getThumb('mistborn-1')} alt="" /></span>
          <span><Planet kind="roshar" max={480} /><img className="book" src={getThumb('stormlight-1')} alt="" /></span>
        </div>
        <div>
          <h2 id="battle-band-title" className="title title--xl">Batalha dos Livros</h2>
          <p className="lead">Dois livros frente a frente, e você só salva um. Qual será o seu campeão?</p>
          <Link className="btn" to="/batalha">Batalhar</Link>
        </div>
      </div>
    </section>
  );
}
