import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import BookCard from '../components/BookCard';
import { books } from '../data/books';
import { worldColor } from '../data/theme';
import Planet from '../cosmos/Planet';
import type { PlanetKind } from '../cosmos/renderer';
import Stars from '../cosmos/Stars';
import Fit from '../ui/Fit';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Book, PathId } from '../types';

type CollectionFilter = 'todos' | 'mistborn' | 'tempestades' | 'warbreaker' | 'secretos';
type AvailabilityFilter = 'todos' | Book['status'];

const collectionFilters: { id: CollectionFilter; label: string }[] = [
  { id: 'todos', label: 'Todas as coleções' },
  { id: 'mistborn', label: 'Mistborn' },
  { id: 'tempestades', label: 'Relatos da Guerra das Tempestades' },
  { id: 'warbreaker', label: 'Warbreaker' },
  { id: 'secretos', label: 'Projetos Secretos' },
];

const availabilityFilters: { id: AvailabilityFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'published', label: 'Publicados' },
  { id: 'preorder', label: 'Pré-venda' },
  { id: 'coming-soon', label: 'Em breve' },
];

const collectionWorld: Record<Exclude<CollectionFilter, 'todos'>, Book['world']> = {
  mistborn: 'scadrial',
  tempestades: 'roshar',
  warbreaker: 'nalthis',
  secretos: 'secret-projects',
};

const groups: { heading: string; description: string; world: Book['world'] }[] = [
  {
    heading: 'Mistborn',
    description: 'Duas eras, um mundo transformado pelo poder dos metais.',
    world: 'scadrial',
  },
  {
    heading: 'Relatos da Guerra das Tempestades',
    description: 'Uma saga monumental de tempestades, juramentos e mundos em conflito.',
    world: 'roshar',
  },
  {
    heading: 'Warbreaker',
    description: 'Uma história completa sobre cores, deuses e escolhas.',
    world: 'nalthis',
  },
  {
    heading: 'Projetos Secretos',
    description: 'Viagens inesperadas por mundos muito diferentes.',
    world: 'secret-projects',
  },
];

const journeySpotlights: Record<PathId, { route: string; destination: string; bookId: string; bookTitle: string }> = {
  aventura: {
    route: 'A porta de entrada',
    destination: 'Scadrial',
    bookId: 'mistborn-1',
    bookTitle: 'O Império Final',
  },
  epico: {
    route: 'A grande saga',
    destination: 'Roshar',
    bookId: 'stormlight-1',
    bookTitle: 'O Caminho dos Reis',
  },
  unico: {
    route: 'Uma história completa',
    destination: 'Nalthis',
    bookId: 'warbreaker',
    bookTitle: 'Warbreaker: O Sopro dos Deuses',
  },
  completo: {
    route: 'O mapa inteiro',
    destination: 'Scadrial',
    bookId: 'mistborn-1',
    bookTitle: 'O Império Final',
  },
};

export default function TramaLibrary() {
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('todos');
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('todos');
  const [selectedPath] = useLocalStorage<PathId | null>('cosmere:selected-path', null);
  const spotlight = selectedPath ? journeySpotlights[selectedPath] : null;

  usePageMeta(
    'Biblioteca Trama | Descubra a Cosmere',
    'Explore os livros de Brandon Sanderson publicados pela Editora Trama e encontre sua próxima jornada.'
  );

  const filteredByWorld = useMemo(() => {
    return groups.map((group) => ({
      ...group,
      books: books
        .filter((book) => {
          const matchesCollection =
            collectionFilter === 'todos' || book.world === collectionWorld[collectionFilter];
          const matchesAvailability =
            availabilityFilter === 'todos' || book.status === availabilityFilter;
          return book.world === group.world && matchesCollection && matchesAvailability;
        })
        .sort((a, b) => a.order - b.order),
    }));
  }, [collectionFilter, availabilityFilter]);

  const hasResults = filteredByWorld.some((group) => group.books.length > 0);

  const showRecommendedBook = () => {
    if (!spotlight) return;
    setCollectionFilter('todos');
    setAvailabilityFilter('todos');
    window.setTimeout(() => {
      document.getElementById(spotlight.bookId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 0);
  };

  return (
    <div id="biblioteca">
      <header className="band band--black page-head"><div className="wrap">
        <p className="tagline">Uma biblioteca de mundos</p>
        <Fit lines={['Livros']} em={3.49} />
        <div className="filters" role="group" aria-label="Filtrar por coleção">
          {collectionFilters.map((f) => (
            <button key={f.id} type="button" aria-pressed={collectionFilter === f.id} onClick={() => setCollectionFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <div className="filters" role="group" aria-label="Filtrar por disponibilidade">
          {availabilityFilters.filter((f) => f.id === 'todos' || books.some((b) => b.status === f.id)).map((f) => (
            <button key={f.id} type="button" aria-pressed={availabilityFilter === f.id} onClick={() => setAvailabilityFilter(f.id)}>{f.label}</button>
          ))}
        </div>
      </div></header>

      {spotlight && (
        <aside className="band band--yellow chosen" aria-label="Livro recomendado para sua jornada"><div className="wrap">
          <h2 className="title">Sua jornada começa em {spotlight.destination}, com {spotlight.bookTitle}.</h2>
          <button type="button" className="btn" onClick={showRecommendedBook}>Ver meu primeiro livro</button>
        </div></aside>
      )}

      {!hasResults && (
        <div className="band band--paper"><div className="wrap">
          <p className="lead">Nenhum livro corresponde a esta combinação de filtros no momento.</p>
          <button type="button" className="btn" onClick={() => { setCollectionFilter('todos'); setAvailabilityFilter('todos'); }}>Limpar filtros</button>
        </div></div>
      )}

      {filteredByWorld.map((group) => group.books.length > 0 && (
        <section key={group.world} style={{ '--world': worldColor[group.world] } as CSSProperties}>
          <div className="group-head">
            <Stars />
            {(group.world === 'secret-projects' ? ['canticle', 'komashi', 'lumar'] : [group.world]).map((kind) => <Planet key={kind} kind={kind as PlanetKind} max={900} light={[-0.75, 0.6, 0.25]} />)}
            <div className="wrap">
            <h2 className="title title--xl">{group.heading}</h2><p className="lead">{group.description}</p>
          </div></div>
          <div className="band band--paper"><div className="wrap">
            <div className={group.books.length === 1 ? 'single' : `shelf ${group.books.length > 4 ? 'shelf--5' : ''}`}>
              {group.books.map((book) => <BookCard key={book.id} book={book} highlighted={spotlight?.bookId === book.id} />)}
            </div>
          </div></div>
        </section>
      ))}
    </div>
  );
}
