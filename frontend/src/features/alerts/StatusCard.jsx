import { Progress } from '@/components/common';
import { money } from '@/utils/format';

const LABEL = { ok: ['✔', 'On track'], warning: ['!', 'Almost there'], danger: ['!', 'Almost exceeded'], exceeded: ['▲', 'Exceeded'] };

export default function StatusCard({ budget: x }) {
  const [icon, text] = LABEL[x.status];
  return (
    <div className={'status-card ' + x.status} tabIndex={0}>
      <span className="status-ico">{icon}</span>
      <h3 className="cap">{x.period} budget</h3><b>{text}</b>
      <Progress percent={x.percent} status={x.status} />
      <small>{Math.round(x.percent)}% of {money(x.amount)}</small>
      {x.categories.filter((c) => c.percent >= 75).map((c) => (
        <small key={c.category_id} className="block">{c.icon} {c.name}: {Math.round(c.percent)}%</small>
      ))}
    </div>
  );
}
