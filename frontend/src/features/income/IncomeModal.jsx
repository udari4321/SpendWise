import { useState } from 'react';
import { incomeApi } from '@/api/income';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, FormActions, Modal, Notice } from '@/components/common';
import { DEFAULT_INCOME_SOURCES } from '@/utils/constants';
import { today } from '@/utils/dates';

export default function IncomeModal({ record, usedSources, onClose, onSaved }) {
  const [f, setF] = useState({
    id: record?.id, source: record?.source || '', amount: record?.amount || '',
    date: record?.date || today(), description: record?.description || '',
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const { submit, errors, message, busy } = useSubmit(async () => { await incomeApi.save(f); onSaved(); });
  const suggestions = [...new Set([...DEFAULT_INCOME_SOURCES, ...usedSources])];

  return (
    <Modal title={record ? 'Edit income' : 'Add income'} onClose={onClose}>
      <form onSubmit={submit} noValidate className="form-grid">
        <Notice>{message}</Notice>
        <Field label="Source" error={errors.source}>
          <input list="income-sources" value={f.source} onChange={set('source')} maxLength={100} autoFocus />
          <datalist id="income-sources">{suggestions.map((s) => <option key={s} value={s} />)}</datalist>
        </Field>
        <Field label="Amount (Rs.)" error={errors.amount}><input type="number" min="0" step="0.01" value={f.amount} onChange={set('amount')} inputMode="decimal" /></Field>
        <Field label="Date received" error={errors.date}><input type="date" value={f.date} onChange={set('date')} /></Field>
        <Field label="Description (optional)" error={errors.description}><input value={f.description} onChange={set('description')} maxLength={255} /></Field>
        <FormActions className="span2" onCancel={onClose} busy={busy} label="Save income" />
      </form>
    </Modal>
  );
}
