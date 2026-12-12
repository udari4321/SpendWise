import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function Hero() {
  const { user } = useAuth();
  return (
    <section className="hero">
      <div>
        <h1>Spend smart.<br />Save more.</h1>
        <p>Track your expenses, manage your budget and reach your financial goals, all in one place built for students.</p>
        <Link className="btn primary big" to={user ? '/dashboard' : '/register'}>Get started</Link>
        <p className="muted small">Free to use. No bank details needed.</p>
      </div>
      <div className="hero-card" aria-hidden="true">
        <div className="hc-row"><span>Available balance</span><b>Rs. 30,000</b></div>
        <div className="hc-bar"><i style={{ width: '70%' }} /></div>
        <div className="hc-row small"><span>🍴 Lunch</span><span>Rs. 350</span></div>
        <div className="hc-row small"><span>🚌 Bus fare</span><span>Rs. 100</span></div>
        <div className="hc-row small"><span>📚 Printing</span><span>Rs. 150</span></div>
      </div>
    </section>
  );
}
