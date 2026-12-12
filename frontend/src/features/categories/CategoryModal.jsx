import { useState } from 'react';
import { categoriesApi } from '@/api/categories';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, FormActions, Modal, Notice } from '@/components/common';
import { CATEGORY_ICONS } from '@/utils/constants';

export default function CategoryModal({ initial, onClose, onSaved }) {
  const [c, setC] = useState(initial);
  const { submit, errors, message, busy } = useSubmit(async () => { await categoriesApi.save(c); onSaved(); });
  return (
    <Modal title={c.id ? 'Edit category' : 'New category'} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="Name" error={errors.name}><input value={c.name} maxLength={60} onChange={(e) => setC({ ...c, name: e.target.value })} autoFocus /></Field>
        <div className="field"><span className="field-label">Icon</span>
          <div className="icon-pick">
            {CATEGORY_ICONS.map((i) => <button type="button" key={i} className={i === c.icon ? 'on' : ''} onClick={() => setC({ ...c, icon: i })}>{i}</button>)}
          </div>
        </div>
        <FormActions onCancel={onClose} busy={busy} label="Save category" />
      </form>
    </Modal>
  );
}
