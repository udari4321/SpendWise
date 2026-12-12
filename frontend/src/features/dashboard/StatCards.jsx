import { money } from '@/utils/format';

export default function StatCards({ data }) {
  return (
    <div className="stat-row">
      <div className="stat good"><span>Available balance</span><b>{money(data.balance)}</b></div>
      <div className="stat"><span>Income this month</span><b>{money(data.month_income)}</b></div>
      <div className="stat warn"><span>Expenses this month</span><b>{money(data.month_expenses)}</b></div>
    </div>
  );
}
