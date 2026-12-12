import { Empty } from '@/components/common';
import { money } from '@/utils/format';

export default function CategoryTable({ categories }) {
  return (
    <section className="card">
      <h2>Expenses by category</h2>
      {categories.length === 0 ? <Empty>No expenses in this range.</Empty> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Category</th><th className="num">Total</th><th className="num">Share</th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.category_id}><td>{c.icon} {c.name}</td><td className="num">{money(c.total)}</td><td className="num">{Math.round(c.percent)}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
