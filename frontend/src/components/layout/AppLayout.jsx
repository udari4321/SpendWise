import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <div className="shell">
      <Sidebar open={open} />
      <div className="main">
        <Topbar onMenu={() => setOpen(!open)} />
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
