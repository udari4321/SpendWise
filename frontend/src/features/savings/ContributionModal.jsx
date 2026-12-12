import { useState } from 'react';
import { savingsApi } from '@/api/savings';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, FormActions, Modal, Notice } from '@/components/common';
import { money } from '@/utils/format';
import { today } from '@/utils/dates';

export default function ContributionModal({ goal, balance, onClose, onSaved }) {
  const [f, setF] = useState({ amount: '', date: today(), description: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const { submit, errors, message, busy } = useSubmit(async () => { await savingsApi.contribute(goal.id, f); onSaved(); });

  return (
    <Modal title={`Add savings to ${goal.name}`} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="Amount (Rs.)" error={errors.amount} hint={`Available balance: ${money(balance)}`}>
          <input type="number" min="0" step="0.01" value={f.amount} onChange={set('amount')} autoFocus />
        </Field>
        <Field label="Date" error={errors.date}><input type="date" value={f.date} onChange={set('date')} /></Field>
        <Field label="Description (optional)" error={errors.description}><input value={f.description} onChange={set('description')} /></Field>
        <FormActions onCancel={onClose} busy={busy} label="Save contribution" />
      </form>
    </Modal>
  );
}
