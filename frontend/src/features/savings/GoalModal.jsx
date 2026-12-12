import { useState } from 'react';
import { savingsApi } from '@/api/savings';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, FormActions, Modal, Notice } from '@/components/common';

export default function GoalModal({ goal, onClose, onSaved }) {
  const [f, setF] = useState({
    id: goal?.id, name: goal?.name || '', target_amount: goal?.target_amount || '', target_date: goal?.target_date || '',
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const { submit, errors, message, busy } = useSubmit(async () => { await savingsApi.saveGoal(f); onSaved(); });

  return (
    <Modal title={goal ? 'Edit goal' : 'New savings goal'} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="Goal name" error={errors.name}><input value={f.name} onChange={set('name')} autoFocus /></Field>
        <Field label="Target amount (Rs.)" error={errors.target_amount}><input type="number" min="0" step="0.01" value={f.target_amount} onChange={set('target_amount')} /></Field>
        <Field label="Deadline (optional)" error={errors.target_date}><input type="date" value={f.target_date} onChange={set('target_date')} /></Field>
        <FormActions onCancel={onClose} busy={busy} label="Save goal" />
      </form>
    </Modal>
  );
}
