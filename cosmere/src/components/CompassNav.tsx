import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems, readingPaths } from '../data/content';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PathId } from '../types';
import { navItemTo } from '../utils/navItemTo';

interface Props { open: boolean; onClose: () => void; activeId: string; }

const navGroups = [
  { title: 'Comece aqui', ids: ['hero', 'cosmere', 'caminho', 'jornada'] },
  { title: 'Explore os mundos', ids: ['scadrial', 'roshar', 'nalthis', 'projetos-secretos'] },
  { title: 'Continue descobrindo', ids: ['autor', 'arquivos', 'biblioteca'] },
];

export default function CompassNav({ open, onClose, activeId }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const [selectedPath] = useLocalStorage<PathId | null>('cosmere:selected-path', null);
  const selectedRoute = readingPaths.find((path) => path.id === selectedPath);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="menu" role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}>
      <button type="button" ref={closeButtonRef} className="menu__close" onClick={onClose}>Fechar</button>
      {navGroups.map((group) => (
        <nav aria-label={group.title} key={group.title}>
          <p>{group.title}</p>
          <ul>
            {group.ids.map((id) => {
              const item = navItems.find((navItem) => navItem.id === id);
              if (!item) return null;
              return (
                <li key={id}>
                  <Link to={navItemTo(item, location.pathname)} onClick={onClose} aria-current={id === activeId ? 'page' : undefined}>{item.label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ))}
      {selectedRoute && <Link className="btn" to="/jornada" onClick={onClose}>Continuar: {selectedRoute.firstBook}</Link>}
    </div>
  );
}
