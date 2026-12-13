import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { budgetsApi } from '@/api/budgets';
import { categoriesApi } from '@/api/categories';
import { useLoad } from '@/hooks/useLoad';
import { useSubmit } from '@/hooks/useSubmit';
import { Loading, PageHead } from '@/components/common';
import PeriodTabs from './PeriodTabs';
import BudgetSummary from './BudgetSummary';
import CategoryAllocations from './CategoryAllocations';

export default function BudgetPage() {
  const budgets = useLoad(budgetsApi.get);
  const cats = useLoad(categoriesApi.list);
    const [params] = useSearchParams();
  const fromLink = params.get('period');
  const [period, setPeriod] = useState(['daily', 'weekly', 'monthly'].includes(fromLink) ? fromLink : 'monthly');
  const [amount, setAmount] = useState('');
  const [alloc, setAlloc] = useState({});
  const [ok, setOk] = useState('');

  const current = budgets.data?.budgets[period];

  // Fill the form whenever the tab or the saved data changes
  useEffect(() => {
    setAmount(current?.amount ?? '');
    setAlloc(Object.fromEntries((current?.categories || []).map((c) => [c.category_id, c.allocated])));
  }, [period, budgets.data]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setOk(''); }, [period]);

  const { submit, errors, message } = useSubmit(async () => {
    await budgetsApi.save({ period, amount, categories: Object.entries(alloc).map(([category_id, a]) => ({ category_id, amount: a })) });
    await budgets.reload();
    setOk('Budget saved.');
  });

  const remove = async () => {
    if (!window.confirm(`Remove your ${period} budget?`)) return;
    await budgetsApi.remove(period);
    budgets.reload();
  };

  if (!budgets.data || !cats.data) return <Loading error={budgets.error || cats.error} />;
  return (
    <>
      <PageHead title="Budget management" sub="Budgets restart automatically each day, week (Monday) and month." />
      <PeriodTabs period={period} onChange={setPeriod} />
      <div className="grid-2">
        <BudgetSummary period={period} current={current} amount={amount} onAmount={setAmount}
          errors={errors} message={message} ok={ok} onSubmit={submit} onRemove={remove} />
        <CategoryAllocations categories={cats.data.items} current={current} alloc={alloc} onChange={setAlloc}
          total={amount} error={errors.categories} />
      </div>
    </>
  );
}
