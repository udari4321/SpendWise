import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const Boot = () => <div className="boot">Loading…</div>;

// Only logged-in users may see these pages
export function Protected({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <Boot />;
  return user ? children : <Navigate to="/login" replace />;
}

// Login / register are hidden once you are logged in
export function GuestOnly({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <Boot />;
  return user ? <Navigate to="/dashboard" replace /> : children;
}
