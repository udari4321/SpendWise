export default function ExpenseFilters({ filters, categories, onChange, onReset }) {
  const set = (k) => (e) => onChange({ ...filters, [k]: e.target.value, page: 1 });
  const setSort = (e) => { const [sort, dir] = e.target.value.split(':'); onChange({ ...filters, sort, dir, page: 1 }); };
  return (
    <div className="filters">
      <input type="search" placeholder="Search expenses…" value={filters.q} onChange={set('q')} aria-label="Search expenses" />
      <select value={filters.category_id} onChange={set('category_id')} aria-label="Category">
        <option value="">All categories</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
      </select>
      <input type="date" value={filters.from} onChange={set('from')} aria-label="From date" />
      <input type="date" value={filters.to} onChange={set('to')} aria-label="To date" />
      <select value={filters.sort + ':' + filters.dir} onChange={setSort} aria-label="Sort">
        <option value="date:desc">Newest first</option><option value="date:asc">Oldest first</option>
        <option value="amount:desc">Highest amount</option><option value="amount:asc">Lowest amount</option>
      </select>
      <button className="btn" onClick={onReset}>All time</button>
    </div>
  );
}
