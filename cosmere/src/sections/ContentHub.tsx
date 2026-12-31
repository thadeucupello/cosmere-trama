import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { articleCategories, articles } from '../data/articles';
import type { ArticleCategory } from '../types';
import Fit from '../ui/Fit';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContentHub() {
  const [category, setCategory] = useState<'todos' | ArticleCategory>('todos');
  const [query, setQuery] = useState('');
  usePageMeta('Arquivos da Cosmere | Editora Trama', 'Guias, mundos e caminhos de leitura para explorar a Cosmere sem spoilers.');

  const featured = articles.find((article) => article.featured)!;
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-BR');
    return articles.filter((article) => (category === 'todos' || article.category === category) && (!term || `${article.title} ${article.excerpt} ${article.eyebrow}`.toLocaleLowerCase('pt-BR').includes(term)));
  }, [category, query]);

  // Sem filtro ativo, o destaque já aparece no topo da página.
  const listed = category === 'todos' && !query.trim() ? filtered.filter((a) => a !== featured) : filtered;

  return (
    <div>
      <header className="band band--black page-head"><div className="wrap">
        <p className="tagline">Guias e contextos, sem spoilers</p>
        <Fit lines={['Arquivos']} em={5.09} />
        <ArticleCard article={featured} featured />
      </div></header>
      <section className="band band--paper"><div className="wrap">
        <div className="head-row">
          <h2 className="title title--xl">Encontre sua próxima descoberta</h2>
          <label className="search"><Search size={20} aria-hidden="true" /><span className="sr">Buscar nos arquivos</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar nos arquivos" type="search" /></label>
        </div>
        <div className="filters" role="group" aria-label="Filtrar artigos por categoria">{articleCategories.map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.label}</button>)}</div>
        <p className="sr" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'arquivo encontrado' : 'arquivos encontrados'}</p>
        {filtered.length ? <div className={`articles ${listed.length === 3 ? 'articles--3' : ''}`}>{listed.map((article) => <ArticleCard key={article.slug} article={article} />)}</div> : <p className="lead">Nenhum arquivo encontrado. Tente outro termo ou volte para todos os assuntos.</p>}
      </div></section>
    </div>
  );
}
