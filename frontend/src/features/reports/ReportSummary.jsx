import { money } from '@/utils/format';

export default function ReportSummary({ report: d }) {
  return (
    <div className="stat-row four pop-stats">
      <div className="stat" tabIndex={0}><span>Income</span><b>{money(d.income)}</b></div>
      <div className="stat warn" tabIndex={0}><span>Expenses</span><b>{money(d.expenses)}</b></div>
      <div className="stat save" tabIndex={0}><span>Savings</span><b>{money(d.savings)}</b></div>
      <div className={'stat ' + (d.net >= 0 ? 'good' : 'warn')} tabIndex={0}>
        <span>Net</span><b>{money(d.net)}</b>
        <small className="hint">Income − expenses − savings</small>
      </div>
    </div>
  );
}