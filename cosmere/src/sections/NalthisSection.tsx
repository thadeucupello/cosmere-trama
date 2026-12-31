import BookCard from '../components/BookCard';
import { getBooksByWorld } from '../data/books';
import { worldColor } from '../data/theme';
import { usePageMeta } from '../hooks/usePageMeta';
import WorldPage, { Series } from '../ui/WorldPage';

const books = getBooksByWorld('nalthis');

const magic = [
  {
    title: 'Respiração',
    description: 'Cada pessoa nasce com uma parcela de energia vital que pode ser entregue a outra. Quanto mais Respirações alguém acumula, mais intensamente percebe cores, sons e o mundo ao redor.',
  },
  {
    title: 'Magia BioCromática',
    description: 'Respirações podem ser utilizadas para despertar objetos e lhes dar comandos. Cordas, tecidos e outros materiais passam a se mover como se estivessem vivos.',
  },
  {
    title: 'Cor',
    description: 'A magia consome a cor dos objetos como combustível. Depois de utilizada, o que antes era vibrante pode se tornar completamente cinzento.',
  },
  {
    title: 'Retornados',
    description: 'Pessoas que morreram de maneira extraordinária e voltaram à vida como deuses. Adorados em Hallandren, eles dependem da Respiração de outras pessoas para continuar existindo.',
  },
];

export default function NalthisSection() {
  usePageMeta(
    'Nalthis | Descubra a Cosmere — Editora Trama',
    'Conheça Nalthis, o mundo de Warbreaker, e sua magia BioCromática construída sobre cor e Respiração.'
  );

  return (
    <WorldPage
      world="nalthis"
      anchor="nalthis"
      lines={['Nalthis']}
      em={4.12}
      tagline="Uma magia feita de cores"
      subtitle="Um mundo onde a vida possui cor, o poder pode ser entregue e até os deuses precisam respirar."
      series="Warbreaker"
      startId="warbreaker"
      coverIds={['warbreaker']}
      magicTitle="Cor, sopro e poder"
      magic={magic}
      next={{ to: '/projetos-secretos', label: 'Projetos Secretos', color: worldColor['secret-projects'] }}
      intro={<>
          <p>
            Nalthis é um mundo de contrastes. De um lado está Idris, um reino austero que desconfia das cores e da
            magia. Do outro, Hallandren, uma cidade exuberante governada por deuses que morreram e retornaram à
            vida. Entre os dois cresce a ameaça de uma guerra capaz de destruir ambos.
          </p>
          <p>
            É nesse cenário que as princesas Siri e Vivenna veem seus destinos tomarem rumos inesperados. Uma delas
            é enviada para se casar com o misterioso Rei-Deus. A outra abandona tudo para tentar salvá-la. Enquanto
            as duas descobrem que quase nada é o que parece, sacerdotes, mercenários, imortais e uma espada muito
            particular movem seus próprios planos.
          </p>
          <p>
            <em>Warbreaker: O Sopro dos Deuses</em> combina intriga política, humor, romance, religião e uma das
            magias mais visuais criadas por Brandon Sanderson.
          </p>
      </>}
    >
      <Series title="Warbreaker: O Sopro dos Deuses" text={<>
          <p>
            Duas irmãs separadas por um tratado. Um Rei-Deus envolto em silêncio. Uma corte de divindades que não
            sabe por que retornou à vida. Em uma cidade onde poder, cor e Respiração podem ser negociados, cada
            escolha pode aproximar dois reinos da paz ou da guerra.
          </p>
          <p>
            Uma história completa em um único volume e uma excelente porta de entrada para a Cosmere. Pode ser
            lida de forma independente, mas suas conexões ganham importância especial para quem também percorre
            Roshar.
          </p>
      </>}>
        <div className="single">
          {books.map((book) => <BookCard key={book.id} book={book} />)}
          <aside className="notice" aria-label="O futuro de Nalthis">
            <strong>O futuro de Nalthis</strong>
            <p>
            A história de <em>Warbreaker</em> termina neste volume, mas Nalthis ainda guarda outros segredos.
            Brandon Sanderson planeja retornar a esse mundo em uma continuação provisoriamente intitulada
            <em> Nightblood</em>, que deverá ampliar algumas das histórias, personagens e perguntas deixadas pelo
            primeiro livro.
          </p>
          <p>O projeto ainda não foi escrito e não possui data de lançamento confirmada.</p>
          </aside>
        </div>
      </Series>
    </WorldPage>
  );
}
