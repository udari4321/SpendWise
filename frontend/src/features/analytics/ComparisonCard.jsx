import { money } from '@/utils/format';

export default function ComparisonCard({ comparison }) {
  const { current, previous, change_percent: change } = comparison;
  const text = change === null
    ? 'No spending in the previous period to compare with.'
    : `${change >= 0 ? 'Up' : 'Down'} ${Math.abs(change)}% compared with the previous period.`;
  return (
    <section className="card">
      <h2>Comparison</h2>
      <div className="compare">
        <div><small className="muted">Previous period</small><b>{money(previous)}</b></div>
        <div><small className="muted">Selected period</small><b>{money(current)}</b></div>
      </div>
      <p className="muted">{text}</p>
    </section>
  );
}
