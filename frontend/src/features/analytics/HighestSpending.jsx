import { money } from '@/utils/format';

export default function HighestSpending({ highest }) {
  return (
    <section className="card highlight">
      <h2>Highest spending</h2>
      <p className="big">{highest.icon} {highest.name}</p>
      <p className="muted">{money(highest.total)} · {Math.round(highest.percent)}% of spending</p>
    </section>
  );
}
