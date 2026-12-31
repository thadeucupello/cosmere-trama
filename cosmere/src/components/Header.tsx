import { useCallback, useState } from 'react';
import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useActiveNavId } from '../hooks/useActiveNavId';
import CompassNav from './CompassNav';
import TramaLogo from './TramaLogo';

const links = [
  { to: '/scadrial', label: 'Scadrial' },
  { to: '/roshar', label: 'Roshar' },
  { to: '/nalthis', label: 'Nalthis' },
  { to: '/projetos-secretos', label: 'Projetos Secretos' },
  { to: '/jornada', label: 'Por onde começar' },
  { to: '/arquivos', label: 'Guias' },
  { to: '/biblioteca', label: 'Livros' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveNavId();
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="site-header">
      <Link to="/" className="site-header__logo" aria-label="Descubra a Cosmere, início"><TramaLogo size="small" /></Link>
      <nav className="site-header__links" aria-label="Principal">
        {links.map((l) => <NavLink key={l.to} to={l.to}>{l.label}</NavLink>)}
      </nav>
      <button type="button" className="site-header__menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu size={24} aria-hidden="true" /> Menu
      </button>
      <CompassNav open={open} onClose={close} activeId={activeId} />
    </header>
  );
}
