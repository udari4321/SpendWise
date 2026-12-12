import { useNavigate } from 'react-router-dom';
import { categoriesApi } from '@/api/categories';
import { useLoad } from '@/hooks/useLoad';
import { Loading, PageHead } from '@/components/common';
import ExpenseForm from './ExpenseForm';

export default function AddExpensePage() {
  const nav = useNavigate();
  const { data, error } = useLoad(categoriesApi.list);
  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Add new expense" sub="Saving updates your totals and budgets straight away." />
      <section className="card narrow-card">
        <ExpenseForm categories={data.items} onSaved={() => nav('/expenses')} onCancel={() => nav(-1)} />
      </section>
    </>
  );
}
