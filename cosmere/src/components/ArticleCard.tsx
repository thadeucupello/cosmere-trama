import { Link } from 'react-router-dom';
import type { Article } from '../types';

export default function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`article-card ${featured ? 'article-card--featured' : ''}`}>
      {article.heroImage && (
        <img src={article.heroImage} alt={article.heroAlt ?? ''} loading="lazy" style={{ objectPosition: article.heroPosition }} />
      )}
      <div>
        <h3><Link to={`/arquivos/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <p className="article-card__meta">{article.readingTime}</p>
      </div>
    </article>
  );
}
