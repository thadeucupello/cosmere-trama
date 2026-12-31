import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Planet from '../cosmos/Planet';
import Stars from '../cosmos/Stars';
import { cosmos } from '../data/cosmos';
import { allStops, bookOf, questions, recommend } from '../data/quiz';
import { linkTo, stopId } from '../data/routes';
import { getThumb } from '../data/thumbs';
import { countVisit } from '../lib/host';
import { usePageMeta } from '../hooks/usePageMeta';
import { useRead } from '../hooks/useRead';

const STEPS = questions.length + 1;

export default function NextBook() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const { read, toggle } = useRead();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  usePageMeta(
    'Qual é o seu próximo livro? | Descubra a Cosmere — Editora Trama',
    'Responda a três perguntas e descubra qual livro de Brandon Sanderson combina com você agora.'
  );

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => { if (step === STEPS) countVisit('/proximo-livro/resultado'); }, [step]);

  const go = (to: number) => { moved.current = true; setStep(to); };
  const answer = (option: number) => {
    setAnswers([...answers.slice(0, step), option]);
    go(step + 1);
  };

  const picks = recommend(answers, read);
  const [best, second] = picks;
  const done = step === STEPS;
  // O planeta muda conforme as respostas apontam para um mundo.
  const planet = answers.length && step > 0 ? best?.stop.planet ?? 'roshar' : 'roshar';
  const question = questions[step];
  const world = best && cosmos.find((w) => w.id === best.stop.planet)!;

  return (
    <section className={`quiz ${done ? 'quiz--done' : ''}`} id="proximo-livro">
      <Stars />
      <div className="quiz__planet" key={planet}><Planet kind={planet} max={900} /></div>
      <div className="wrap quiz__body">
        {!done && (
          <div className="quiz__top">
            <p>Qual é o seu próximo livro?</p>
            <div className="quiz__steps" role="img" aria-label={`Passo ${step + 1} de ${STEPS}`}>
              {Array.from({ length: STEPS }, (_, i) => <i key={i} className={i <= step ? 'is-on' : ''} />)}
            </div>
          </div>
        )}

        {question && (
          <div className="quiz__step" key={step}>
            <h1 ref={heading} tabIndex={-1} className="title title--xl">{question.title}</h1>
            <div className="quiz__options">
              {question.options.map((option, i) => (
                <button type="button" key={option.label} aria-pressed={answers[step] === i} onClick={() => answer(i)}>{option.label}</button>
              ))}
            </div>
          </div>
        )}

        {step === questions.length && (
          <div className="quiz__step" key="lidos">
            <h1 ref={heading} tabIndex={-1} className="title title--xl">Quais você já leu?</h1>
            <p className="lead">Toque nas capas, para a indicação não repetir nenhum. Se ainda não leu, é só seguir.</p>
            <div className="quiz__shelf">
              {allStops.map((stop) => {
                const on = read.includes(stopId(stop));
                return (
                  <button type="button" key={stopId(stop)} aria-pressed={on} aria-label={`Já li ${stop.label}`} onClick={() => toggle(stopId(stop))}>
                    <img className="book" src={getThumb(stopId(stop))} alt="" />
                    {on && <Check className="route__check" strokeWidth={3.5} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {!done && step > 0 && (
          <div className={`quiz__nav ${step === questions.length ? 'quiz__nav--stick' : ''}`}>
            <button type="button" className="btn btn--line" onClick={() => go(step - 1)}><ArrowLeft size={18} aria-hidden="true" /> Voltar</button>
            {step === questions.length && <button type="button" className="btn" onClick={() => go(STEPS)}>Ver meu próximo livro</button>}
          </div>
        )}

        {done && best && world && (
          <div className="quiz__result">
            <img key={stopId(best.stop)} className="book" src={bookOf(best.stop).cover} alt={`Capa de ${best.stop.label}`} />
            <div aria-live="polite">
              <p className="tagline">Seu próximo livro é</p>
              <h1 ref={heading} tabIndex={-1} className="title title--xl">{best.stop.label}</h1>
              <p className="lead">{best.reason}</p>
              <p className="quiz__available">{best.stop.bookId === 'mistborn-era2-box' ? 'Disponível nas livrarias, no Box Mistborn: Wax & Wayne' : 'Disponível nas livrarias'}</p>
              <div className="actions">
                <Link className="btn" to={linkTo(best.stop)}>Conhecer {world.name}</Link>
                <button type="button" className="btn btn--line" onClick={() => toggle(stopId(best.stop))}>Já li este</button>
              </div>
              {second && (
                <Link className="quiz__second" to={linkTo(second.stop)}>
                  <img className="book" src={getThumb(stopId(second.stop))} alt="" />
                  <span><small>Outra boa escolha</small><strong>{second.stop.label}</strong></span>
                </Link>
              )}
              <p className="quiz__links">
                <button type="button" onClick={() => { setAnswers([]); go(0); }}>Refazer o teste</button>
                <Link to="/jornada">Ver minha jornada</Link>
              </p>
            </div>
          </div>
        )}

        {done && !best && (
          <div className="quiz__step">
            <h1 ref={heading} tabIndex={-1} className="title title--xl">Você já percorreu a Cosmere inteira.</h1>
            <p className="lead">São {allStops.length} livros lidos. Sua jornada merece ser mostrada.</p>
            <div className="actions">
              <Link className="btn" to="/jornada">Ver e compartilhar minha jornada</Link>
              <button type="button" className="btn btn--line" onClick={() => go(questions.length)}>Rever meus livros</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
