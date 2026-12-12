import { Link } from 'react-router-dom';
import { Empty } from '@/components/common';

const DOT = { danger: '🔴', warning: '🟠', info: '🔵' };

export default function AlertHistory({ data, onReadAll }) {
  return (
    <section className="card">
      <div className="between">
        <h2>Alert history</h2>
        {data.unread > 0 && <button className="btn" onClick={onReadAll}>Mark all as read</button>}
      </div>
      {data.items.length === 0 ? <Empty>No alerts yet. You can turn alerts on or off in <Link to="/profile">settings</Link>.</Empty> : (
        <ul className="list">
          {data.items.map((a) => (
            <li key={a.id} className={a.is_read ? '' : 'unread'}>
              <span>{DOT[a.type]} {a.message}</span><small className="muted">{a.created_at}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
