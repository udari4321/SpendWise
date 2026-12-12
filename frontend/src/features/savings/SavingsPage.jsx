import { useState } from 'react';
import { Link } from 'react-router-dom';
import { savingsApi } from '@/api/savings';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, PageHead } from '@/components/common';
import { money } from '@/utils/format';
import GoalCard from './GoalCard';
import GoalModal from './GoalModal';
import ContributionModal from './ContributionModal';

export default function SavingsPage() {
  const { data, error, reload } = useLoad(savingsApi.goals);
  const [modal, setModal] = useState(null); // { type: 'goal' | 'contribute', goal? }
  const close = () => setModal(null);
  const saved = () => { close(); reload(); };

  const remove = async (g) => {
    if (!window.confirm(`Delete "${g.name}"? Its saved ${money(g.saved)} returns to your available balance.`)) return;
    await savingsApi.removeGoal(g.id);
    reload();
  };

  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Savings goals" sub={`Available to save: ${money(data.balance)}`}>
        <Link to="/savings/history" className="btn">Savings history</Link>
        <button className="btn primary" onClick={() => setModal({ type: 'goal' })}>+ New goal</button>
      </PageHead>
      {data.items.length === 0 ? <Empty>No goals yet. Create one, like “Laptop fund”, to start saving.</Empty> : (
        <div className="goal-grid">
          {data.items.map((g) => (
            <GoalCard key={g.id} goal={g} onDelete={remove}
              onEdit={(goal) => setModal({ type: 'goal', goal })} onContribute={(goal) => setModal({ type: 'contribute', goal })} />
          ))}
        </div>
      )}
      {modal?.type === 'goal' && <GoalModal goal={modal.goal} onClose={close} onSaved={saved} />}
      {modal?.type === 'contribute' && <ContributionModal goal={modal.goal} balance={data.balance} onClose={close} onSaved={saved} />}
    </>
  );
}
