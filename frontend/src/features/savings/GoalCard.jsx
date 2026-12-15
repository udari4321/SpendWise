import { Progress } from '@/components/common';
import { money, prettyDate } from '@/utils/format';

export default function GoalCard({ goal: g, onEdit, onDelete, onContribute }) {
  return (
    <section className="card goal">
      <div className="between"><h2>{g.name}</h2>{g.status === 'completed' && <span className="chip">🎉 Goal reached</span>}</div>
      <div className="goal-nums">
        <div><small className="muted">Target</small><b>{money(g.target_amount)}</b></div>
        <div><small className="muted">Saved</small><b>{money(g.saved)}</b></div>
        <div><small className="muted">Remaining</small><b>{money(g.remaining)}</b></div>
      </div>
      <Progress percent={g.percent} status="ok" />
      <p className="muted small">{Math.round(g.percent)}% saved{g.target_date && ` · Deadline ${prettyDate(g.target_date)}`}</p>
      <div className="form-actions">
        <button className="link danger" onClick={() => onDelete(g)}>Delete</button>
        <button className="link" onClick={() => onEdit(g)}>Edit</button>
        {g.status !== 'completed' && <button className="btn primary" onClick={() => onContribute(g)}>Add savings</button>}
      </div>
    </section>
  );
}