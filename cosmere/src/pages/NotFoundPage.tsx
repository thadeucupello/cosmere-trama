import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta(
    'Página não encontrada | Descubra a Cosmere',
    'Esta página não foi encontrada. Volte ao início para continuar explorando a Cosmere.'
  );

  return (
    <section className="band band--black page-head">
      <div className="wrap">
        <h1 className="title title--xl">Este mundo ainda não foi encontrado.</h1>
        <p className="lead">A página não existe ou mudou de endereço.</p>
        <Link className="btn" to="/">Voltar ao início</Link>
      </div>
    </section>
  );
}
