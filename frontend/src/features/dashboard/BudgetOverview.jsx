import { Link } from 'react-router-dom';
import { Progress } from '@/components/common';
import { BUDGET_PERIODS } from '@/utils/constants';

export default function BudgetOverview({ budgets }) {
  return (
    <section className="card">
      <h2>Budget overview</h2>
      {BUDGET_PERIODS.map((p) => {
        const b = budgets[p];
        return (
          <div key={p} className="bo-row">
            <span className="cap">{p}</span>
            {b ? <><Progress percent={b.percent} status={b.status} /><b>{Math.round(b.percent)}%</b></> : <Link to="/budget" className="small">Set budget</Link>}
          </div>
        );
      })}
    </section>
  );
}
