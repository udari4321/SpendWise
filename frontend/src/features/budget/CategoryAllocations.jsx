import { money } from '@/utils/format';

// Right card: optional per-category limits
export default function CategoryAllocations({ categories, current, alloc, onChange, total, error }) {
  const sum = Object.values(alloc).reduce((t, v) => t + (Number(v) || 0), 0);
  return (
    <section className="card">
      <h2>Category budgets <small className="muted">(optional)</small></h2>
      <p className="muted small">Allocated {money(sum)} of {money(total || 0)}. {error}</p>
      <ul className="list">
        {categories.map((c) => {
          const row = current?.categories.find((x) => x.category_id === c.id);
          return (
            <li key={c.id}>
              <span>{c.icon} {c.name}{row && <small className="muted block">Spent {money(row.spent)}</small>}</span>
              <input className="mini" type="number" min="0" step="0.01" placeholder="0" aria-label={`${c.name} allocation`}
                value={alloc[c.id] ?? ''} onChange={(e) => onChange({ ...alloc, [c.id]: e.target.value })} />
            </li>
          );
        })}
      </ul>
      <p className="muted small">Press “{current ? 'Update' : 'Create'} budget” to save allocations.</p>
    </section>
  );
}
