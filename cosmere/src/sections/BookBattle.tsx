import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import ShareArt from '../components/ShareArt';
import Planet from '../cosmos/Planet';
import { prefersStill } from '../cosmos/renderer';
import Stars from '../cosmos/Stars';
import { drawFighters, MAX, MIN, playBattle, shuffle } from '../data/battle';
import { allStops, bookOf } from '../data/quiz';
import { linkTo, stopId, type Stop } from '../data/routes';
import { getThumb } from '../data/thumbs';
import { drawBattle } from '../lib/battleImage';
import { countVisit } from '../lib/host';
import { usePageMeta } from '../hooks/usePageMeta';
import { useRead } from '../hooks/useRead';

export default function BookBattle() {
  const { read } = useRead();
  const [picked, setPicked] = useState<string[]>([]);
  const [fighters, setFighters] = useState<Stop[] | null>(null);
  const [choices, setChoices] = useState<number[]>([]);
  const [falling, setFalling] = useState<number | null>(null);
  const [sharing, setSharing] = useState(false);
  const touched = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const timer = useRef(0);

  usePageMeta(
    'Batalha dos Livros | Descubra a Cosmere — Editora Trama',
    'Coloque os livros de Brandon Sanderson frente a frente, escolha um de cada vez e descubra qual é o seu campeão.'
  );

  // A lista de lidos pode chegar depois, da página de fora. Só vale até a pessoa mexer nas capas.
  const readKey = read.join();
  useEffect(() => { if (!touched.current) setPicked(drawFighters(readKey.split(','))); }, [readKey]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const battle = useMemo(() => (fighters ? playBattle(fighters, choices) : null), [fighters, choices]);
  const champion = battle?.champion;
  const stage = !fighters ? 'pick' : champion ? 'end' : 'duel';

  useEffect(() => {
    if (stage === 'end') countVisit('/batalha/resultado');
  }, [stage]);
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
    heading.current?.focus({ preventScroll: true });
  }, [fighters, choices]);

  const toggle = (id: string) => {
    touched.current = true;
    setPicked((now) => (now.includes(id) ? now.filter((x) => x !== id) : now.length < MAX ? [...now, id] : now));
  };
  const start = () => {
    moved.current = true;
    setChoices([]);
    setFighters(shuffle(allStops.filter((s) => picked.includes(stopId(s)))));
  };
  const choose = (side: number) => {
    if (falling !== null) return;
    const next = () => { setFalling(null); setChoices((now) => [...now, side]); };
    if (prefersStill()) { next(); return; }
    setFalling(1 - side);
    timer.current = window.setTimeout(next, 620);
  };
  const back = () => {
    window.clearTimeout(timer.current);
    setFalling(null);
    if (choices.length) setChoices(choices.slice(0, -1));
    else setFighters(null);
  };

  const draw = useCallback(() => drawBattle(champion!, battle!.podium), [champion, battle]);
  const total = (fighters?.length ?? 1) - 1;
  const full = picked.length === MAX;
  const final = stage === 'duel' && choices.length + 1 === total;

  return (
    <section className={`quiz battle ${champion ? 'quiz--done' : ''}`} id="batalha">
      <Stars />
      {stage === 'pick' && <div className="quiz__planet"><Planet kind="scadrial" max={900} /></div>}
      {champion && <div className="quiz__planet"><Planet kind={champion.planet} max={900} /></div>}
      <div className="wrap quiz__body">
        {stage === 'pick' && (
          <>
            <div className="quiz__step">
              <h1 ref={heading} tabIndex={-1} className="title title--xl">Batalha dos Livros</h1>
              <p className="lead">Escolha de {MIN} a {MAX} livros que você já leu. Eles duelam, dois a dois, até sobrar o seu campeão.</p>
              {read.length < MIN && (
                <p className="battle__hint">{read.length ? 'Leu só um até agora?' : 'Ainda não leu nenhum?'} <Link to="/proximo-livro">Descubra o seu próximo livro</Link></p>
              )}
              <div className="quiz__shelf">
                {allStops.map((stop) => {
                  const id = stopId(stop);
                  const on = picked.includes(id);
                  return (
                    <button type="button" key={id} aria-pressed={on} aria-disabled={!on && full} aria-label={`${stop.label} na batalha`} onClick={() => toggle(id)}>
                      <img className="book" src={getThumb(id)} alt="" />
                      {on && <Check className="route__check" strokeWidth={3.5} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="quiz__nav quiz__nav--stick battle__bar">
              <p aria-live="polite"><strong>{picked.length} de {MAX}</strong> {full ? 'Para trocar, tire um.' : picked.length < MIN ? `Escolha pelo menos ${MIN}.` : 'Pode entrar mais.'}</p>
              <button type="button" className="btn" disabled={picked.length < MIN} onClick={start}>Começar</button>
            </div>
          </>
        )}

        {battle?.duel && (
          <>
            <div className="quiz__top">
              <p>{final && total > 1 ? 'Último duelo' : `Duelo ${choices.length + 1} de ${total}`}</p>
              <div className="quiz__steps" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i <= choices.length ? 'is-on' : ''} />)}</div>
            </div>
            <div className={`battle__duel ${final ? 'battle__duel--final' : ''}`} key={choices.length}>
              <h1 ref={heading} tabIndex={-1} className="title title--xl">{final ? 'A grande final' : 'Qual você salva?'}</h1>
              {final && <p className="lead">Só um será o seu campeão. Qual você salva?</p>}
              <div className="battle__pair">
                {battle.duel.map((stop, side) => (
                  <button type="button" key={stopId(stop)} onClick={() => choose(side)}
                    className={falling === null ? '' : falling === side ? 'is-out' : 'is-in'}>
                    <span className="battle__cover">
                      <Planet kind={stop.planet} max={520} />
                      <img className="book" src={bookOf(stop).cover} alt="" />
                    </span>
                    <strong>{stop.label}</strong>
                  </button>
                ))}
              </div>
            </div>
            <div className="quiz__nav"><button type="button" className="btn btn--line" onClick={back}><ArrowLeft size={18} aria-hidden="true" /> Voltar</button></div>
          </>
        )}

        {champion && battle && (
          <div className="quiz__result">
            <img className="book" src={bookOf(champion).cover} alt={`Capa de ${champion.label}`} />
            <div>
              <p className="tagline">Seu campeão é</p>
              <h1 ref={heading} tabIndex={-1} className="title title--xl">{champion.label}</h1>
              <p className="lead">{battle.wins > 1 ? `Venceu os ${battle.wins} duelos que disputou.` : 'Venceu o duelo que disputou.'}</p>
              <div className="actions">
                <button type="button" className="btn" onClick={() => setSharing(true)}>Compartilhar</button>
                <button type="button" className="btn btn--line" onClick={() => { if (!touched.current) setPicked(drawFighters(read)); setFighters(null); setChoices([]); }}>Nova batalha</button>
              </div>
              <ol className="battle__podium" start={2}>
                {battle.podium.map((stop, i) => (
                  <li key={stopId(stop)}><img className="book" src={getThumb(stopId(stop))} alt="" /><span><small>{i + 2}º lugar</small><strong>{stop.label}</strong></span></li>
                ))}
              </ol>
              <p className="quiz__links">
                <button type="button" onClick={back}>Mudar a final</button>
                <Link to={linkTo(champion)}>Conhecer o livro</Link>
                <Link to="/jornada">Ver minha jornada</Link>
              </p>
            </div>
          </div>
        )}
      </div>
      {sharing && champion && (
        <ShareArt title="Seu campeão está pronto" alt={`Meu campeão na Batalha dos Livros é ${champion.label}`}
          name="batalha-dos-livros.jpg" visit="/batalha/compartilhar" draw={draw} onClose={() => setSharing(false)} />
      )}
    </section>
  );
}
