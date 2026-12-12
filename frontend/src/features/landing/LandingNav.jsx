import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function LandingNav() {
  const { user } = useAuth();
  return (
    <header className="land-nav">
      <span className="brand dark">Spend<span>Wise</span></span>
      <nav>
        <a href="#features">Features</a><a href="#about">About</a><a href="#faq">FAQ</a>
        {user ? <Link className="btn primary" to="/dashboard">Open dashboard</Link> : (
          <><Link to="/login">Log in</Link><Link className="btn primary" to="/register">Get started</Link></>
        )}
      </nav>
    </header>
  );
}
