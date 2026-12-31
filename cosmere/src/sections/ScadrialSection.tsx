import BookCard from '../components/BookCard';
import { getBooksByWorld } from '../data/books';
import { worldColor } from '../data/theme';
import { usePageMeta } from '../hooks/usePageMeta';
import WorldPage, { Series } from '../ui/WorldPage';

const scadrialBooks = getBooksByWorld('scadrial');
const originalTrilogyGroup = scadrialBooks.filter((b) => b.series === 'Mistborn: a Trilogia Original');
const eraTwoBooks = scadrialBooks.filter((b) => b.series === 'Mistborn: Era Dois');
const secretHistory = scadrialBooks.find((b) => b.series === 'Mistborn: História Secreta');

const magicSystems = [
  {
    title: 'Alomancia',
    description: 'Metais ingeridos e “queimados” despertam habilidades extraordinárias. Cada metal concede um poder diferente.',
  },
  {
    title: 'Feruquimia',
    description:
      'Força, velocidade, memória e outros atributos podem ser armazenados em metais para serem recuperados quando necessário.',
  },
  {
    title: 'Hemalurgia',
    description:
      'Uma prática proibida que utiliza os metais de uma forma muito mais sombria. Seus verdadeiros segredos são revelados ao longo da saga.',
  },
];

export default function ScadrialSection() {
  usePageMeta(
    'Scadrial | Descubra a Cosmere — Editora Trama',
    'Conheça Scadrial, o mundo de Mistborn: Alomancia, Feruquimia, Hemalurgia e os livros publicados pela Trama.'
  );

  return (
    <WorldPage
      world="scadrial"
      anchor="scadrial"
      lines={['Scadrial']}
      em={4.86}
      tagline="Um mundo de cinzas e névoas"
      subtitle="Aqui, o poder dos metais pode mudar o destino de impérios."
      series="Mistborn"
      startId="mistborn-1"
      coverIds={['mistborn-1']}
      magicTitle="Sistemas de magia"
      magic={magicSystems}
      next={{ to: '/roshar', label: 'Roshar', color: worldColor.roshar }}
      intro={<>
          <p>
            Scadrial é o palco de uma saga construída para atravessar eras. Na Trilogia Original, você encontrará
            um império coberto por cinzas, uma sociedade dividida pela opressão e um grupo de ladrões disposto a
            realizar o golpe impossível: derrubar um governante imortal. É uma história de revolução, poder e
            sobrevivência, conduzida por uma jovem que ainda está descobrindo do que é capaz.
          </p>
          <p>
            Trezentos anos depois, a Era Dois acompanha uma Scadrial em plena transformação. Ferrovias, armas,
            grandes cidades e novas tecnologias dividem espaço com a Alomancia e a Feruquimia. A fantasia épica
            ganha elementos de investigação, aventura de fronteira e romance policial, enquanto as consequências
            da primeira trilogia continuam moldando o mundo.
          </p>
          <p>
            E a história ainda não terminou. Brandon Sanderson já trabalha em <em>Ghostbloods</em>, a terceira era
            de Mistborn, ambientada aproximadamente cinquenta anos depois e inspirada nos anos 1980 e no início da
            era da computação. Mais adiante, o planejamento do autor levará Scadrial até a era espacial. Assim,
            Mistborn acompanhará um mesmo mundo desde um império de cinzas até um futuro de ficção científica.
          </p>
      </>}
    >
      <Series title="A Trilogia Original" text={<p>
          Uma fantasia épica com o ritmo de uma história de assalto. Tudo começa com um grupo de ladrões decidido
          a derrubar um império governado há mil anos pelo mesmo homem. A partir daí, a trama cresce livro a livro
          até alcançar o destino de toda Scadrial. Uma história completa em três volumes e a melhor porta de entrada
          para a Cosmere.
      </p>}>
        <div className="shelf">{originalTrilogyGroup.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </Series>

      <Series title="Era Dois" text={<>
          <p>
            Scadrial sobreviveu ao fim do mundo e entrou em uma nova era. Trezentos anos depois da Trilogia
            Original, ferrovias atravessam o continente, armas substituem espadas e os primeiros arranha-céus
            transformam as cidades. A Alomancia e a Feruquimia continuam presentes, agora combinadas às invenções
            de uma sociedade em plena modernização.
          </p>
          <p>
            É nesse mundo que surgem Wax e Wayne, dois homens da lei com poderes, métodos e temperamentos muito
            diferentes. Misturando fantasia, investigação, aventura de fronteira e romance policial, os quatro
            livros revelam como as decisões da primeira era continuam moldando Scadrial e aproximam Mistborn das
            grandes conexões da Cosmere.
          </p>
          <p>Recomendamos a leitura depois da Trilogia Original.</p>
      </>}>
        <div className="shelf shelf--5">{eraTwoBooks.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </Series>

      {secretHistory && (
        <Series title="História Secreta" text={<>
          <p>
                Há outra história acontecendo por trás dos acontecimentos da Trilogia Original. <em>Mistborn:
                História Secreta</em> revisita momentos decisivos da saga por uma perspectiva inesperada, revela
                parte da engrenagem oculta da Cosmere e transforma a maneira como enxergamos alguns personagens e
                acontecimentos de Scadrial.
              </p>
              <p>
                É uma leitura complementar, feita para quem deseja atravessar as fronteiras da história principal
                e começar a perceber com mais clareza as conexões entre os mundos de Brandon Sanderson.
              </p>
        </>}>
          <div className="single">
            <BookCard book={secretHistory} />
            <aside className="notice" aria-label="Aviso sobre a ordem de leitura">
              <strong>Atenção: esta história contém grandes spoilers da Trilogia Original.</strong>
              <p>
                Leia somente depois de <em>O Herói das Eras</em>. Para preservar também as revelações da Era Dois,
                a experiência ideal é ler depois de <em>Os Braceletes da Perdição</em>.
              </p>
            </aside>
          </div>
        </Series>
      )}
    </WorldPage>
  );
}
