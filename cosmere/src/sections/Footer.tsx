import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../data/content';
import { navItemTo } from '../utils/navItemTo';
import { socialLinks } from '../data/social';
import TramaLogo from '../components/TramaLogo';

const footerNavIds = ['scadrial', 'roshar', 'nalthis', 'projetos-secretos', 'jornada', 'arquivos', 'biblioteca'];

export default function Footer() {
  const location = useLocation();
  const footerItems = navItems.filter((item) => footerNavIds.includes(item.id));

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div><TramaLogo size="large" /><p>Editora Trama, o guia oficial de Brandon Sanderson no Brasil.</p></div>
        <nav aria-label="Links do rodapé">
          <ul>{footerItems.map((item) => <li key={item.id}><Link to={navItemTo(item, location.pathname)}>{item.label}</Link></li>)}</ul>
        </nav>
        <ul aria-label="Redes sociais da Trama">
          {socialLinks.map((social) => <li key={social.id}><a href={social.url} target="_blank" rel="noreferrer">{social.label.replace('Trama no ', '')}</a></li>)}
        </ul>
      </div>
      <p className="site-footer__legal">© {new Date().getFullYear()} Editora Trama. Todos os direitos reservados.</p>
    </footer>
  );
}
