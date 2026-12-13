import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categoriesApi } from '@/api/categories';
import { expensesApi } from '@/api/expenses';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, Modal, Notice, PageHead } from '@/components/common';
import { monthEnd, monthStart } from '@/utils/dates';
import ExpenseFilters from './ExpenseFilters';
import ExpenseTable from './ExpenseTable';
import ExpenseForm from './ExpenseForm';
import Pagination from './Pagination';

const DEFAULTS = { q: '', category_id: '', from: monthStart(), to: monthEnd(), sort: 'date', dir: 'desc', page: 1 };

export default function ExpenseHistoryPage() {
  const [params] = useSearchParams();
  const start = {
    ...DEFAULTS,
    category_id: params.get('category_id') || '',
    from: params.get('from') || DEFAULTS.from,
    to: params.get('to') || DEFAULTS.to,
  };
  const [filters, setFilters] = useState(start);
  const [applied, setApplied] = useState(start); // filters after a short typing delay
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const cats = useLoad(categoriesApi.list);
  const list = useLoad(() => expensesApi.list(applied), [applied]);

  useEffect(() => { const t = setTimeout(() => setApplied(filters), 250); return () => clearTimeout(t); }, [filters]);

  const remove = async (id) => {
    if (!window.confirm('Delete this expense? This cannot be undone.')) return;
    try { await expensesApi.remove(id); setMsg(''); list.reload(); } catch (e) { setMsg(e.message); }
  };

  return (
    <>
      <PageHead title="Expense history"><Link to="/expenses/new" className="btn primary">+ Add expense</Link></PageHead>
      <section className="card">
        <ExpenseFilters filters={filters} categories={cats.data?.items || []} onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULTS, from: '', to: '' })} />
        <Notice>{msg}</Notice>
        {!list.data ? <Loading error={list.error} /> : list.data.items.length === 0 ? <Empty>No expenses match these filters.</Empty> : (
          <>
            <ExpenseTable items={list.data.items} onEdit={setEditing} onDelete={remove} />
            <Pagination data={list.data} page={filters.page} onPage={(page) => setFilters({ ...filters, page })} />
          </>
        )}
      </section>
      {editing && cats.data && (
        <Modal title="Edit expense" onClose={() => setEditing(null)}>
          <ExpenseForm categories={cats.data.items} initial={editing} onCancel={() => setEditing(null)}
            onSaved={() => { setEditing(null); list.reload(); }} />
        </Modal>
      )}
    </>
  );
}
