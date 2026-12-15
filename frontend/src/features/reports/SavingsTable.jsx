import { Empty } from '@/components/common';
import { money } from '@/utils/format';

// Savings added to each goal during the selected date range
export default function SavingsTable({ goals, total }) {
  return (
    <section className="card">
      <h2>Savings by goal</h2>
      {goals.length === 0 ? <Empty>No savings recorded in this range.</Empty> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Goal</th><th className="num">Saved</th><th className="num">Share</th></tr></thead>
            <tbody>
              {goals.map((g) => (
                <tr key={g.goal_id}>
                  <td>🐷 {g.name}</td>
                  <td className="num">{money(g.total)}</td>
                  <td className="num">{total > 0 ? Math.round((g.total / total) * 100) : 0}%</td>
                </tr>
              ))}
              <tr><td><b>Total saved</b></td><td className="num"><b>{money(total)}</b></td><td /></tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}