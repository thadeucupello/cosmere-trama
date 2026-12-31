import BookCard from '../components/BookCard';
import { getBooksByWorld } from '../data/books';
import { usePageMeta } from '../hooks/usePageMeta';
import WorldPage, { Series } from '../ui/WorldPage';

const allBooks = getBooksByWorld('secret-projects');
const cosmereBooks = allBooks.filter((b) => b.isPartOfCosmere !== false);
const nonCosmereBooks = allBooks.filter((b) => b.isPartOfCosmere === false);

export default function SecretProjects() {
  usePageMeta(
    'Projetos Secretos | Descubra a Cosmere — Editora Trama',
    'Conheça as edições especiais dos Projetos Secretos, publicadas pela Editora Trama.'
  );

  return (
    <WorldPage
      world="secret-projects"
      anchor="projetos-secretos"
      lines={['Projetos', 'Secretos']}
      em={5.04}
      tagline="Quatro livros escritos em segredo"
      subtitle="Três abrem novos cantos da Cosmere. Um leva você para além dela."
      series="Lumar, Komashi e Cântico"
      startId="secret-project-1"
      coverIds={['secret-project-2', 'secret-project-1', 'secret-project-4']}
      next={{ to: '/jornada', label: 'Sua jornada', color: '#0a0a0a' }}
      intro={<>
          <p>
            Durante os anos de pandemia, Brandon Sanderson fez algo que ninguém esperava: escreveu novos livros em
            segredo. Quando revelou o projeto ao público, a campanha criada para publicá-los reuniu mais de 185 mil
            leitores e arrecadou US$ 41,7 milhões, tornando-se o maior financiamento coletivo da história do
            Kickstarter.
          </p>
          <p>
            Dessa surpresa nasceram quatro romances independentes, cada um com sua própria atmosfera, seu próprio
            mundo e uma identidade visual especial. Três expandem a Cosmere. Um segue por um caminho completamente
            diferente.
          </p>
          <p>Você não precisa ler os quatro em ordem. Cada história abre uma nova porta.</p>
      </>}
    >
      <Series title="Histórias da Cosmere" text={<p>
          <em>Tress</em> e <em>Yumi</em> funcionam muito bem como primeiras viagens pela Cosmere. <em>O Homem
          Iluminado</em> se conecta mais profundamente a outras histórias e recompensa especialmente quem já
          conhece Roshar.
      </p>}>
        <div className="shelf shelf--3">{cosmereBooks.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </Series>

      {nonCosmereBooks.length > 0 && (
        <Series title="Uma aventura fora da Cosmere" text={<p>
          Este livro nasceu da mesma campanha e recebeu o mesmo tratamento especial, mas sua história não
              pertence à Cosmere.
        </p>}>
          <div className="single">
            {nonCosmereBooks.map((book) => <BookCard key={book.id} book={book} />)}
            <aside className="notice" aria-label="Ainda há segredos por vir">
              <strong>Ainda há segredos por vir</strong>
              <p>
            Brandon Sanderson já nos ensinou que um segredo nunca é apenas o que parece. Novas histórias continuam
            surgindo, novos mundos aguardam além do mapa e algumas portas ainda não estão prontas para ser abertas.
          </p>
          <p>Por enquanto, estas são as viagens que podemos compartilhar. O restante permanece em segredo.</p>
              <a href="#newsletter">Receba as novidades da Trama</a>
            </aside>
          </div>
        </Series>
      )}
    </WorldPage>
  );
}
