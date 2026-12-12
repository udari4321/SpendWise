import { useState } from 'react';
import { expensesApi } from '@/api/expenses';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, FormActions, Notice } from '@/components/common';
import { PAYMENT_METHODS } from '@/utils/constants';
import { today } from '@/utils/dates';

// Used by "Add expense" and by the edit dialog in Expense history
export default function ExpenseForm({ categories, initial, onSaved, onCancel }) {
  const [f, setF] = useState({
    id: initial?.id,
    name: initial?.name || '', amount: initial?.amount || '', category_id: initial?.category_id || categories[0]?.id || '',
    date: initial?.date || today(), payment_method: initial?.payment_method || 'Cash', description: initial?.description || '',
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const { submit, errors, message, busy } = useSubmit(async () => { await expensesApi.save(f); onSaved(); });

  return (
    <form onSubmit={submit} className="form-grid" noValidate>
      <Notice>{message}</Notice>
      <Field label="Expense name" error={errors.name}><input value={f.name} onChange={set('name')} placeholder="e.g. Lunch" maxLength={150} autoFocus /></Field>
      <Field label="Date" error={errors.date}><input type="date" value={f.date} onChange={set('date')} /></Field>
      <Field label="Amount (Rs.)" error={errors.amount}><input type="number" min="0" step="0.01" value={f.amount} onChange={set('amount')} placeholder="Enter amount" inputMode="decimal" /></Field>
      <Field label="Payment method" error={errors.payment_method}>
        <select value={f.payment_method} onChange={set('payment_method')}>{PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}</select>
      </Field>
      <Field label="Category" error={errors.category_id}>
        <select value={f.category_id} onChange={set('category_id')}>{categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}</select>
      </Field>
      <Field label="Description (optional)" error={errors.description}><input value={f.description} onChange={set('description')} placeholder="Add details…" maxLength={255} /></Field>
      <FormActions className="span2" onCancel={onCancel} busy={busy} label={initial?.id ? 'Save changes' : 'Save expense'} />
    </form>
  );
}
