import { money } from '@/utils/format';

export default function StatCards({ data }) {
  return (
    <div className="stat-row pop-stats">
      <div className="stat good" tabIndex={0}><span>Available balance</span><b>{money(data.balance)}</b></div>
      <div className="stat" tabIndex={0}><span>Income this month</span><b>{money(data.month_income)}</b></div>
      <div className="stat warn" tabIndex={0}><span>Expenses this month</span><b>{money(data.month_expenses)}</b></div>
    </div>
  );
}