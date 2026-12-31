import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../data/articles';

export default function LatestArticles() {
  return (
    <section className="band band--black" id="arquivos" aria-label="Guias de leitura">
      <div className="wrap">
        <div className="head-row">
          <h2 className="title title--xl">Guias sem spoilers</h2>
          <Link className="btn btn--line" to="/arquivos">Ver todos os arquivos</Link>
        </div>
        <div className="articles articles--4">{articles.slice(0, 4).map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
      </div>
    </section>
  );
}
