import { money } from '@/utils/format';

export default function ReportSummary({ report: d }) {
  return (
    <div className="stat-row">
      <div className="stat"><span>Income</span><b>{money(d.income)}</b></div>
      <div className="stat warn"><span>Expenses</span><b>{money(d.expenses)}</b></div>
      <div className={'stat ' + (d.net >= 0 ? 'good' : 'warn')}><span>Net</span><b>{money(d.net)}</b></div>
    </div>
  );
}
