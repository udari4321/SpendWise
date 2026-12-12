import { Link } from 'react-router-dom';
import { budgetsApi } from '@/api/budgets';
import { notificationsApi } from '@/api/notifications';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, PageHead } from '@/components/common';
import StatusCard from './StatusCard';
import AlertHistory from './AlertHistory';

export default function BudgetMonitoringPage() {
  const b = useLoad(budgetsApi.get);
  const n = useLoad(notificationsApi.list);
  if (!b.data || !n.data) return <Loading error={b.error || n.error} />;

  const list = Object.values(b.data.budgets).filter(Boolean);
  const needsCare = list.some((x) => x.percent >= 75);

  return (
    <>
      <PageHead title="Budget monitoring" sub="Alerts appear at 75%, 90% and 100% of each budget." />
      {list.length === 0 ? <Empty>No budgets yet. <Link to="/budget">Set a budget</Link> to start monitoring.</Empty> : (
        <div className="status-row">{list.map((x) => <StatusCard key={x.period} budget={x} />)}</div>
      )}
      {needsCare && <div className="notice warn">💡 Consider reducing non-essential expenses.</div>}
      <AlertHistory data={n.data} onReadAll={async () => { await notificationsApi.readAll(); n.reload(); }} />
    </>
  );
}
