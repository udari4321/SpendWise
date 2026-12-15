import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { notificationsApi } from '@/api/notifications';

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [unread, setUnread] = useState(0);

  // Refresh the 🔔 count on every page change, and when a page announces a new notification
  useEffect(() => {
    const load = () => notificationsApi.list().then((r) => setUnread(r.unread)).catch(() => {});
    load();
    window.addEventListener('sw-notifications', load);
    return () => window.removeEventListener('sw-notifications', load);
  }, [pathname]);

  return (
    <header className="topbar">
      <button className="icon-btn menu" onClick={onMenu} aria-label="Toggle menu">☰</button>
      <div className="topbar-right">
        <Link to="/alerts" className="bell" aria-label={`${unread} unread alerts`}>🔔{unread > 0 && <b>{unread}</b>}</Link>
        <Link to="/expenses/new" className="btn primary">+ Add expense</Link>
        <Link to="/profile" className="avatar" title={user.full_name}>{user.full_name.slice(0, 1).toUpperCase()}</Link>
      </div>
    </header>
  );
}