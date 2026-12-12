import { Empty } from '@/components/common';
import { money, prettyDate } from '@/utils/format';

export default function IncomeTable({ items, onEdit, onDelete }) {
  return (
    <section className="card">
      <h2>Income records</h2>
      {items.length === 0 ? <Empty>No income yet. Add your first allowance to see your balance.</Empty> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Source</th><th className="num">Amount</th><th>Actions</th></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td>{prettyDate(r.date)}</td>
                  <td>{r.source}{r.description && <small className="muted block">{r.description}</small>}</td>
                  <td className="num">{money(r.amount)}</td>
                  <td className="actions">
                    <button className="link" onClick={() => onEdit(r)}>Edit</button>
                    <button className="link danger" onClick={() => onDelete(r.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
