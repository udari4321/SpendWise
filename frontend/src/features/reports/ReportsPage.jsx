import { useState } from 'react';
import { reportsApi } from '@/api/reports';
import { useLoad } from '@/hooks/useLoad';
import { Loading, PageHead } from '@/components/common';
import { rangePreset } from './rangePresets';
import RangePicker from './RangePicker';
import ReportSummary from './ReportSummary';
import MonthlyChart from './MonthlyChart';
import CategoryTable from './CategoryTable';
import SavingsTable from './SavingsTable';

export default function ReportsPage() {
  const [range, setRange] = useState(rangePreset('year'));
  const { data, error } = useLoad(() => reportsApi.report(range[0], range[1]), [range]);

  return (
    <>
      <PageHead title="Reports" sub="Pick a date range to summarise." />
      <RangePicker range={range} onChange={setRange} />
      {!data ? <Loading error={error} /> : (
        <>
          <ReportSummary report={data} />
          <MonthlyChart months={data.months} />
          <SavingsTable goals={data.savings_by_goal} total={data.savings} />
          <CategoryTable categories={data.categories} />
        </>
      )}
    </>
  );
}
