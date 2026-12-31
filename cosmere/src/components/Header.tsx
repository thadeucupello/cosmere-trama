import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { menuGroups } from '../data/menu';
import MenuLinks from './MenuLinks';
import TramaLogo from './TramaLogo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="site-header">
      <Link to="/" className="site-header__logo" aria-label="Descubra a Cosmere, início"><TramaLogo size="small" /></Link>
      <nav className="site-header__links" aria-label="Principal">
        {menuGroups.flatMap((g) => g.links).map((l) => <NavLink key={l.to} to={l.to}>{l.label}</NavLink>)}
      </nav>
      <button type="button" ref={button} className="site-header__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />} {open ? 'Fechar' : 'Menu'}
      </button>
      {open && (
        <>
          <div className="menu-shade" onClick={() => setOpen(false)} />
          <nav id="menu" className="menu" aria-label="Menu"><MenuLinks onNavigate={() => setOpen(false)} /></nav>
        </>
      )}
    </header>
  );
}
