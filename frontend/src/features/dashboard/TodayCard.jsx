import { money } from '@/utils/format';

export default function TodayCard({ total, count }) {
  return (
    <section className="card">
      <h2>Today's expenses</h2>
      <p className="big">{money(total)}</p>
      <p className="muted">{count} transaction{count === 1 ? '' : 's'}</p>
    </section>
  );
}
