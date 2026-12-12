import { money, prettyDate } from '@/utils/format';

export default function ExpenseTable({ items, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Payment</th><th className="num">Amount</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.id}>
              <td>{prettyDate(r.date)}</td>
              <td>{r.name}{r.description && <small className="muted block">{r.description}</small>}</td>
              <td>{r.icon} {r.category}</td>
              <td>{r.payment_method}</td>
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
  );
}
