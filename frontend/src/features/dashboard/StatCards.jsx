import { money } from '@/utils/format';

export default function StatCards({ data }) {
  return (
    <div className="stat-row four pop-stats">
      <div className="stat good" tabIndex={0}>
        <span>Available balance</span><b>{money(data.balance)}</b>
        <small className="hint">All time: income − expenses − savings</small>
      </div>
      <div className="stat" tabIndex={0}><span>Income this month</span><b>{money(data.month_income)}</b></div>
      <div className="stat warn" tabIndex={0}><span>Expenses this month</span><b>{money(data.month_expenses)}</b></div>
      <div className="stat save" tabIndex={0}>
        <span>Total savings</span><b>{money(data.savings)}</b>
        <small className="hint">Saved in your goals</small>
      </div>
    </div>
  );
}