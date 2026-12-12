import { Link } from 'react-router-dom';
import { Empty } from '@/components/common';
import { money, prettyDate } from '@/utils/format';

export default function RecentTransactions({ items }) {
  return (
    <section className="card">
      <div className="between"><h2>Recent transactions</h2><Link to="/expenses" className="small">View all</Link></div>
      {items.length === 0 ? <Empty>No expenses yet. <Link to="/expenses/new">Add your first one.</Link></Empty> : (
        <ul className="list">
          {items.map((r) => (
            <li key={r.id}>
              <span>{r.icon} {r.name} <small className="muted">· {r.category}</small></span>
              <span className="right-col"><b>{money(r.amount)}</b><small className="muted">{prettyDate(r.date)}</small></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
