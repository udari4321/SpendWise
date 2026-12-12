import { useState } from 'react';
import { categoriesApi } from '@/api/categories';
import { useLoad } from '@/hooks/useLoad';
import { Empty, Loading, Notice, PageHead } from '@/components/common';
import { CATEGORY_ICONS } from '@/utils/constants';
import CategoryCard from './CategoryCard';
import CategoryModal from './CategoryModal';

export default function CategoriesPage() {
  const { data, error, reload } = useLoad(categoriesApi.list);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const remove = async (c) => {
    if (!window.confirm(`Remove "${c.name}"?`)) return;
    try { await categoriesApi.remove(c.id); setMsg(''); reload(); } catch (e) { setMsg(e.message); }
  };

  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Categories" sub="Predefined categories are shared. Create your own for anything else.">
        <button className="btn primary" onClick={() => { setMsg(''); setEditing({ name: '', icon: CATEGORY_ICONS[0] }); }}>+ Add category</button>
      </PageHead>
      <Notice>{msg}</Notice>
      {data.items.length === 0 ? <Empty>No categories.</Empty> : (
        <div className="cat-grid">
          {data.items.map((c) => <CategoryCard key={c.id} category={c} onEdit={setEditing} onRemove={remove} />)}
        </div>
      )}
      {editing && <CategoryModal initial={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
    </>
  );
}
