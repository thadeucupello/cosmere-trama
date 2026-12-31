import { Link } from 'react-router-dom';
import MenuLinks from '../components/MenuLinks';
import TramaLogo from '../components/TramaLogo';
import { socialLinks } from '../data/social';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Link to="/" aria-label="Descubra a Cosmere, início"><TramaLogo size="large" /></Link>
        <nav aria-label="Links do rodapé"><MenuLinks /></nav>
      </div>
      <div className="site-footer__end">
        <ul aria-label="Redes sociais da Trama">
          {socialLinks.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.label.replace('Trama no ', '')}</a></li>)}
        </ul>
        <p>© {new Date().getFullYear()} Editora Trama</p>
      </div>
    </footer>
  );
}
