import brandonPortrait from '../assets/brandon/portrait.webp';

const highlights = [
  { label: 'Hugo Award', detail: 'The Emperor’s Soul, 2013' },
  { label: 'David Gemmell Legend Award', detail: 'The Way of Kings, 2011' },
  { label: 'Best-seller internacional', detail: 'Um dos grandes nomes da fantasia contemporânea' },
  { label: '35 idiomas', detail: 'Obras publicadas ao redor do mundo' },
];

export default function AboutAuthor() {
  return (
    <section id="autor" className="author" aria-label="Quem é Brandon Sanderson">
      <img src={brandonPortrait} alt="Retrato de Brandon Sanderson" width={1540} height={1995} loading="lazy" decoding="async" />
      <div>
        <h2 className="title title--xl">Quem é Brandon Sanderson?</h2>
        <p className="lead">
          É o autor por trás de Mistborn, Relatos da Guerra das Tempestades e dos mundos que formam a Cosmere. Suas
          histórias combinam sistemas de magia engenhosos, personagens marcantes e conexões que crescem livro a livro.
        </p>
        <dl>{highlights.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.detail}</dd></div>)}</dl>
      </div>
    </section>
  );
}
