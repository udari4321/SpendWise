import { reportsApi } from '@/api/reports';
import { useLoad } from '@/hooks/useLoad';
import { Loading, PageHead } from '@/components/common';
import StatCards from './StatCards';
import TodayCard from './TodayCard';
import BudgetOverview from './BudgetOverview';
import RecentTransactions from './RecentTransactions';
import SpendingSummary from './SpendingSummary';
import QuickActions from './QuickActions';

export default function DashboardPage() {
  const { data, error } = useLoad(reportsApi.dashboard);
  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Dashboard" sub="Your money at a glance." />
      <StatCards data={data} />
      <div className="grid-2">
        <TodayCard total={data.today_total} count={data.today_count} />
        <BudgetOverview budgets={data.budgets} />
        <RecentTransactions items={data.recent} />
        <SpendingSummary categories={data.categories} />
      </div>
      <QuickActions />
    </>
  );
}
