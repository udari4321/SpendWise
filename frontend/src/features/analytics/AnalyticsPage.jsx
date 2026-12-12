import { useState } from 'react';
import { reportsApi } from '@/api/reports';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, PageHead } from '@/components/common';
import DonutChart from '@/components/charts/DonutChart';
import { ANALYTICS_PERIODS } from '@/utils/constants';
import { money } from '@/utils/format';
import WeekdayChart from './WeekdayChart';
import ComparisonCard from './ComparisonCard';
import HighestSpending from './HighestSpending';

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('this_month');
  const { data: d, error } = useLoad(() => reportsApi.analytics(period), [period]);

  return (
    <>
      <PageHead title="Analytics">
        <select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Period">
          {ANALYTICS_PERIODS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </PageHead>
      {!d ? <Loading error={error} /> : d.total === 0 ? <Empty>No expenses in this period.</Empty> : (
        <div className="grid-2">
          <section className="card">
            <h2>Spending by category</h2>
            <DonutChart categories={d.categories} center={<><b>{money(d.total)}</b><small>Total expenses</small></>} />
          </section>
          <WeekdayChart weekdays={d.weekdays} />
          <ComparisonCard comparison={d.comparison} />
          <HighestSpending highest={d.highest} />
        </div>
      )}
    </>
  );
}
