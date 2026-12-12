import { useState } from 'react';
import { Link } from 'react-router-dom';
import { savingsApi } from '@/api/savings';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, Notice, PageHead } from '@/components/common';
import { money, prettyDate } from '@/utils/format';

export default function SavingsHistoryPage() {
  const [goal, setGoal] = useState('');
  const [msg, setMsg] = useState('');
  const goals = useLoad(savingsApi.goals);
  const hist = useLoad(() => savingsApi.history(goal), [goal]);

  const remove = async (id) => {
    if (!window.confirm('Delete this savings entry? The amount returns to your available balance.')) return;
    try { await savingsApi.removeContribution(id); hist.reload(); } catch (e) { setMsg(e.message); }
  };

  return (
    <>
      <PageHead title="Savings history"><Link to="/savings" className="btn primary">Add savings</Link></PageHead>
      <section className="card">
        <div className="filters">
          <select value={goal} onChange={(e) => setGoal(e.target.value)} aria-label="Goal">
            <option value="">All goals</option>
            {goals.data?.items.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>
        <Notice>{msg}</Notice>
        {!hist.data ? <Loading error={hist.error} /> : hist.data.items.length === 0 ? <Empty>No savings recorded yet.</Empty> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Goal</th><th>Description</th><th className="num">Amount</th><th /></tr></thead>
              <tbody>
                {hist.data.items.map((r) => (
                  <tr key={r.id}>
                    <td>{prettyDate(r.date)}</td><td>{r.goal}</td><td>{r.description || '—'}</td><td className="num">{money(r.amount)}</td>
                    <td className="actions"><button className="link danger" onClick={() => remove(r.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
