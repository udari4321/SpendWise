import { useState } from 'react';
import { incomeApi } from '@/api/income';
import { useLoad } from '@/hooks/useLoad';
import { Loading, Notice, PageHead } from '@/components/common';
import SourcesCard from './SourcesCard';
import IncomeTable from './IncomeTable';
import IncomeModal from './IncomeModal';

export default function IncomePage() {
  const { data, error, reload } = useLoad(incomeApi.list);
  const [modal, setModal] = useState(null); // null = closed, {} = new, record = edit
  const [msg, setMsg] = useState('');

  const remove = async (id) => {
    if (!window.confirm('Delete this income record?')) return;
    try { await incomeApi.remove(id); setMsg(''); reload(); } catch (e) { setMsg(e.message); }
  };

  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Income management" sub="Record allowances, scholarships, part-time pay and gifts.">
        <button className="btn primary" onClick={() => setModal({})}>+ Add income</button>
      </PageHead>
      <Notice>{msg}</Notice>
      <div className="grid-side">
        <SourcesCard sources={data.sources} />
        <IncomeTable items={data.items} onEdit={setModal} onDelete={remove} />
      </div>
      {modal && (
        <IncomeModal record={modal.id ? modal : null} usedSources={data.sources.map((s) => s.source)}
          onClose={() => setModal(null)} onSaved={() => { setModal(null); reload(); }} />
      )}
    </>
  );
}
