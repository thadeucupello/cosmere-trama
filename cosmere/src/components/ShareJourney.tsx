import { useCallback } from 'react';
import { readingTotal } from '../data/pages';
import { stopId, type Stop } from '../data/routes';
import { drawJourney } from '../lib/journeyImage';
import ShareArt from './ShareArt';

interface Props { stops: Stop[]; read: string[]; onClose: () => void }

export default function ShareJourney({ stops, read, onClose }: Props) {
  const draw = useCallback(() => drawJourney(stops, read), [stops, read]);
  const total = readingTotal(stops.map(stopId).filter((id) => read.includes(id)));
  return (
    <ShareArt title={`Você já leu ${total.pages} páginas`} alt="Mapa da sua jornada na Cosmere, com os livros já lidos em destaque"
      name="minha-jornada-na-cosmere.jpg" visit="/jornada/compartilhar" draw={draw} onClose={onClose} />
  );
}
