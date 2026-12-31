import { Link, useParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import ArticleShare from '../components/ArticleShare';
import RelatedBookCard from '../components/RelatedBookCard';
import { articles, getArticle } from '../data/articles';
import { books } from '../data/books';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  usePageMeta(article ? `${article.title} | Arquivos da Cosmere` : 'Arquivo não encontrado | A Cosmere', article?.excerpt);

  if (!article) return <section className="band band--navy page-head"><div className="wrap"><h1 className="title title--xl">Este arquivo ainda não foi encontrado.</h1><Link className="btn" to="/arquivos">Voltar aos arquivos</Link></div></section>;

  const relatedBooks = article.relatedBookIds.map((id) => books.find((book) => book.id === id)).filter((book): book is NonNullable<typeof book> => Boolean(book));
  const relatedArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <div className="article">
      <header className="band band--navy article__head"><div className="wrap">
        <div>
          <Link className="back" to="/arquivos">Todos os arquivos</Link>
          <h1 className="title title--xl">{article.title}</h1>
          <p className="lead">{article.excerpt}</p>
          <p className="article__meta">Por Editora Trama, {article.publishedAt}. {article.readingTime}.</p>
        </div>
        {article.heroImage && (
          <figure>
            <img src={article.heroImage} alt={article.heroAlt ?? ''} />
            {article.imageCredit && (
              <figcaption>{article.imageSource}. Ilustração: <a href={article.imageCreditUrl} target="_blank" rel="noreferrer">{article.imageCredit}</a></figcaption>
            )}
          </figure>
        )}
      </div></header>

      <article className="band band--paper"><div className="wrap article__body">
        {article.blocks.map((block, index) => {
          if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>;
          if (block.type === 'callout') return <aside key={index} className="notice"><strong>{block.title}</strong><p>{block.text}</p></aside>;
          if (block.type === 'spoiler') return <details key={index}><summary>{block.title} <span>(orientação de spoiler)</span></summary><p>{block.text}</p></details>;
          return <p key={index}>{block.text}</p>;
        })}
        <ArticleShare title={article.title} />
      </div></article>

      <section className="band band--tint"><div className="wrap"><h2 className="title title--xl">Livros relacionados</h2><div className="shelf shelf--3">{relatedBooks.map((book) => <RelatedBookCard key={book.id} book={book} />)}</div></div></section>
      <section className="band band--navy"><div className="wrap"><h2 className="title title--xl">Continue lendo</h2><div className="articles">{relatedArticles.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>
    </div>
  );
}
