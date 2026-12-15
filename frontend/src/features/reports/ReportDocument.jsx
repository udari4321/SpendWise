import { Bar } from 'react-chartjs-2';
import { useAuth } from '@/context/AuthContext';
import { money, prettyDate } from '@/utils/format';

const pct = (part, whole) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

/*
  Formal report layout. It is invisible on screen and is the only thing that appears
  when the user presses "Print / Save as PDF" (see styles/print.css).
*/
export default function ReportDocument({ report: d }) {
  const { user } = useAuth();
  const generated = new Date().toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
  const cats = [...d.categories].sort((a, b) => b.total - a.total);
  const topCat = cats[0];
  const savingsRate = pct(d.savings, d.income);
  const spendRatio = pct(d.expenses, d.income);

  const chart = {
    labels: d.months.map((m) => m.label),
    datasets: [
      { label: 'Income', data: d.months.map((m) => m.income), backgroundColor: '#5b7fe8' },
      { label: 'Expenses', data: d.months.map((m) => m.expenses), backgroundColor: '#12a594' },
      { label: 'Savings', data: d.months.map((m) => m.savings), backgroundColor: '#8e6cd8' },
    ],
  };
  const chartOptions = {
    animation: false, responsive: true, maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } },
    plugins: { legend: { position: 'bottom' } },
  };

  return (
    <div className="report-doc" aria-hidden="true">
      {/* ---------- Title block ---------- */}
      <header className="rd-head">
        <div className="rd-brand">SpendWise</div>
        <h1>Personal Financial Report</h1>
        <p className="rd-period">Reporting period: {prettyDate(d.from)} – {prettyDate(d.to)}</p>
      </header>

            <table className="rd-meta">
        <tbody>
          <tr><th>Prepared for</th><td>{user?.full_name}</td><th>Generated on</th><td>{generated}</td></tr>
          <tr><th>Currency</th><td>Sri Lankan Rupee (Rs.)</td><th /><td /></tr>
        </tbody>
      </table>

      {/* ---------- 1. Summary ---------- */}
      <section className="rd-section">
        <h2>1. Summary</h2>
        <div className="rd-stats">
          <div><span>Total income</span><b>{money(d.income)}</b></div>
          <div><span>Total expenses</span><b>{money(d.expenses)}</b></div>
          <div><span>Total savings</span><b>{money(d.savings)}</b></div>
          <div><span>Net balance</span><b>{money(d.net)}</b></div>
        </div>
        <ul className="rd-points">
          <li>Expenses were <b>{spendRatio}%</b> of income and savings were <b>{savingsRate}%</b> of income.</li>
          {topCat && <li>Highest spending category: <b>{topCat.name}</b> ({money(topCat.total)}, {Math.round(topCat.percent)}% of expenses).</li>}
          <li>Net balance = income − expenses − savings.</li>
        </ul>
      </section>

      {/* ---------- 2. Monthly overview ---------- */}
      <section className="rd-section">
        <h2>2. Monthly Overview</h2>
        {d.months.length > 0 && <div className="rd-chart"><Bar data={chart} options={chartOptions} /></div>}
        <table className="rd-table">
          <thead><tr><th>Month</th><th className="num">Income</th><th className="num">Expenses</th><th className="num">Savings</th><th className="num">Net</th></tr></thead>
          <tbody>
            {d.months.map((m) => (
              <tr key={m.month}>
                <td>{m.label}</td><td className="num">{money(m.income)}</td><td className="num">{money(m.expenses)}</td>
                <td className="num">{money(m.savings)}</td><td className="num">{money(m.income - m.expenses - m.savings)}</td>
              </tr>
            ))}
            <tr className="rd-total">
              <td>Total</td><td className="num">{money(d.income)}</td><td className="num">{money(d.expenses)}</td>
              <td className="num">{money(d.savings)}</td><td className="num">{money(d.net)}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* ---------- 3. Expenses by category ---------- */}
      <section className="rd-section">
        <h2>3. Expenses by Category</h2>
        {cats.length === 0 ? <p className="rd-empty">No expenses recorded in this period.</p> : (
          <table className="rd-table">
            <thead><tr><th className="num">No.</th><th>Category</th><th className="num">Amount</th><th className="num">Share</th></tr></thead>
            <tbody>
              {cats.map((c, i) => (
                <tr key={c.category_id}><td className="num">{i + 1}</td><td>{c.name}</td><td className="num">{money(c.total)}</td><td className="num">{Math.round(c.percent)}%</td></tr>
              ))}
              <tr className="rd-total"><td /><td>Total expenses</td><td className="num">{money(d.expenses)}</td><td className="num">100%</td></tr>
            </tbody>
          </table>
        )}
      </section>

      {/* ---------- 4. Savings by goal ---------- */}
      <section className="rd-section">
        <h2>4. Savings by Goal</h2>
        {d.savings_by_goal.length === 0 ? <p className="rd-empty">No savings recorded in this period.</p> : (
          <table className="rd-table">
            <thead><tr><th className="num">No.</th><th>Goal</th><th className="num">Amount saved</th><th className="num">Share</th></tr></thead>
            <tbody>
              {d.savings_by_goal.map((g, i) => (
                <tr key={g.goal_id}><td className="num">{i + 1}</td><td>{g.name}</td><td className="num">{money(g.total)}</td><td className="num">{pct(g.total, d.savings)}%</td></tr>
              ))}
              <tr className="rd-total"><td /><td>Total saved</td><td className="num">{money(d.savings)}</td><td className="num">100%</td></tr>
            </tbody>
          </table>
        )}
      </section>

      <p className="rd-foot">This report was generated automatically by SpendWise from the records entered by the account holder.</p>
    </div>
  );
}