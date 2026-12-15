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
import ReportDocument from './ReportDocument';

export default function ReportsPage() {
  const [range, setRange] = useState(rangePreset('year'));
  const { data, error } = useLoad(() => reportsApi.report(range[0], range[1]), [range]);

  // The browser uses the page title as the default PDF file name
  const handlePrint = () => {
    const oldTitle = document.title;
    document.title = `SpendWise-Report_${range[0]}_to_${range[1]}`;
    const restore = () => { document.title = oldTitle; window.removeEventListener('afterprint', restore); };
    window.addEventListener('afterprint', restore);
    window.print();
  };

  return (
    <>
      <div className="screen-only">
        <PageHead title="Reports" sub="Pick a date range to summarise." />
        <RangePicker range={range} onChange={setRange} onPrint={handlePrint} canPrint={!!data} />
        {!data ? <Loading error={error} /> : (
          <>
            <ReportSummary report={data} />
            <MonthlyChart months={data.months} />
            <SavingsTable goals={data.savings_by_goal} total={data.savings} />
            <CategoryTable categories={data.categories} />
          </>
        )}
      </div>
      {data && <ReportDocument report={data} />}
    </>
  );
}