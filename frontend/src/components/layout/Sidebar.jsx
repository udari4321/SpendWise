import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { NAV_ITEMS } from './navItems';

export default function Sidebar({ open }) {
  const { logout } = useAuth();
  const nav = useNavigate();
  return (
    <aside className={'sidebar' + (open ? ' open' : '')}>
      <Link to="/dashboard" className="brand">Spend<span>Wise</span></Link>
      <nav>{NAV_ITEMS.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav>
      <button className="logout" onClick={async () => { await logout(); nav('/'); }}>Log out</button>
    </aside>
  );
}
