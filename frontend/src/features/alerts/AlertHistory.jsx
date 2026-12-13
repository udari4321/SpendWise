import { Link, useNavigate } from 'react-router-dom';
import { notificationsApi } from '@/api/notifications';
import { Empty } from '@/components/common';

const DOT = { danger: '🔴', warning: '🟠', info: '🔵' };

export default function AlertHistory({ data, onReadAll }) {
  const nav = useNavigate();

  // Mark as read, then go to the page the alert is about
  const open = async (a) => {
    if (!a.is_read) { try { await notificationsApi.read(a.id); } catch { /* still navigate */ } }
    nav(a.link);
  };

  return (
    <section className="card">
      <div className="between">
        <h2>Alert history</h2>
        {data.unread > 0 && <button className="btn" onClick={onReadAll}>Mark all as read</button>}
      </div>
      {data.items.length === 0 ? <Empty>No alerts yet. You can turn alerts on or off in <Link to="/profile">settings</Link>.</Empty> : (
        <ul className="list">
          {data.items.map((a) => (
            <li key={a.id} className={'alert-li' + (a.is_read ? '' : ' unread')}>
              <button className="alert-row" onClick={() => open(a)}>
                <span>{DOT[a.type]} {a.message}</span>
                <small className="muted">{a.created_at} · View →</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}