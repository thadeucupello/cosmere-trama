import { NavLink } from 'react-router-dom';
import { menuGroups } from '../data/menu';

/** As duas colunas de links, iguais no menu e no rodapé. */
export default function MenuLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="menu-links">
      {menuGroups.map((group) => (
        <div key={group.title}>
          <p>{group.title}</p>
          <ul>{group.links.map((l) => <li key={l.to}><NavLink to={l.to} onClick={onNavigate}>{l.label}</NavLink></li>)}</ul>
        </div>
      ))}
    </div>
  );
}
