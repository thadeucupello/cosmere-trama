import BookCard from '../components/BookCard';
import { getBooksByWorld } from '../data/books';
import { worldColor } from '../data/theme';
import { usePageMeta } from '../hooks/usePageMeta';
import WorldPage, { Series } from '../ui/WorldPage';

const books = getBooksByWorld('roshar');

const blocks = [
  {
    title: 'Altas Tempestades',
    description:
      'Muralhas de vento, chuva e pedra que atravessam o continente, transformando a paisagem e determinando o ritmo da vida em Roshar.',
  },
  {
    title: 'Luz das tempestades',
    description:
      'Uma energia capturada em esferas durante as tempestades. Ela ilumina cidades, alimenta a magia e pode conceder habilidades extraordinárias.',
  },
  {
    title: 'Spren',
    description:
      'Seres atraídos por emoções, ideias e forças da natureza. Em Roshar, medo, glória, dor e até o vento podem ganhar forma diante dos olhos.',
  },
  {
    title: 'Cavaleiros Radiantes',
    description:
      'Dez antigas ordens formadas por pessoas ligadas aos spren. Seus poderes nascem de vínculos e juramentos que precisam ser vividos, não apenas pronunciados.',
  },
  {
    title: 'Espadas e Armaduras Fractais',
    description:
      'Relíquias dos antigos Radiantes que concedem poder quase sobre-humano e podem transformar o destino de uma batalha ou de um reino.',
  },
];

export default function RosharSection() {
  usePageMeta(
    'Roshar | Descubra a Cosmere — Editora Trama',
    'Conheça Roshar, o mundo de Relatos da Guerra das Tempestades, e os livros publicados pela Trama.'
  );

  return (
    <WorldPage
      world="roshar"
      anchor="roshar"
      lines={['Roshar']}
      em={4.05}
      tagline="Um mundo varrido por tempestades"
      subtitle="Um mundo de pedra, onde juramentos despertam poderes e antigas lendas começam a retornar."
      series="Relatos da Guerra das Tempestades"
      startId="stormlight-1"
      coverIds={['stormlight-1']}
      magicTitle="O que você vai encontrar"
      magic={blocks}
      next={{ to: '/nalthis', label: 'Nalthis', color: worldColor.nalthis }}
      intro={<>
          <p>
            Roshar é um mundo moldado por tempestades tão violentas que transformaram sua paisagem, sua fauna e a
            maneira como seus povos vivem. Reinos disputam poder em guerras intermináveis, enquanto Espadas e
            Armaduras Fractais, vestígios de uma era lendária, ainda são capazes de decidir batalhas e coroar
            governantes.
          </p>
          <p>
            É nesse cenário que se cruzam as histórias de Kaladin, um soldado que luta para não perder a esperança;
            Shallan, uma jovem estudiosa cercada por segredos; e Dalinar, um guerreiro assombrado pelo próprio
            passado. Cada um carrega feridas, verdades ocultas e juramentos que podem mudar o destino do mundo.
          </p>
          <p>
            Enquanto uma antiga ameaça volta a despertar, os Cavaleiros Radiantes, desaparecidos há séculos,
            começam a deixar novos sinais. Relatos da Guerra das Tempestades é uma fantasia épica sobre guerra,
            honra, poder e pessoas quebradas tentando reconstruir a si mesmas antes que Roshar seja destruída.
          </p>
      </>}
    >
      <Series title="Relatos da Guerra das Tempestades" text={<>
          <p>
            A obra mais monumental de Brandon Sanderson foi planejada em dez volumes, divididos em dois arcos de
            cinco livros. Cada volume amplia Roshar, acompanha diferentes personagens e revela novas camadas de uma
            guerra cujas origens atravessam milhares de anos.
          </p>
          <p>
            Os cinco primeiros livros formam o arco inicial, centrado nas jornadas de Kaladin, Shallan, Dalinar,
            Eshonai e Szeth. Embora cada volume tenha seus próprios conflitos, a história deve ser lida em ordem.
          </p>
          <p>
            <em>Vento e Verdade</em> encerra esse primeiro grande arco. A saga continuará no
            futuro com outros cinco volumes e uma nova etapa da história de Roshar.
          </p>
      </>}>
        <div className="shelf shelf--5">{books.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </Series>
    </WorldPage>
  );
}
