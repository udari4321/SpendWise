import { Field, Notice, Progress } from '@/components/common';
import { money } from '@/utils/format';

// Left card: current progress + the amount form
export default function BudgetSummary({ period, current, amount, onAmount, errors, message, ok, onSubmit, onRemove }) {
  return (
    <section className="card">
      <h2 className="cap">{period} budget</h2>
      {current ? (
        <>
          <p className="big">{money(current.amount)}</p>
          <Progress percent={current.percent} status={current.status} />
          <p className="muted">
            Spent {money(current.spent)} · {current.remaining >= 0 ? `Remaining ${money(current.remaining)}` : `Over by ${money(-current.remaining)}`} · {Math.round(current.percent)}% used
          </p>
        </>
      ) : <p className="muted">No {period} budget yet. Set an amount to start tracking.</p>}
      <form onSubmit={onSubmit} noValidate>
        <Notice>{message}</Notice><Notice type="success">{ok}</Notice>
        <Field label="Budget amount (Rs.)" error={errors.amount}>
          <input type="number" min="0" step="0.01" value={amount} onChange={(e) => onAmount(e.target.value)} inputMode="decimal" />
        </Field>
        <div className="form-actions">
          {current && <button type="button" className="btn danger-o" onClick={onRemove}>Remove budget</button>}
          <button className="btn primary">{current ? 'Update budget' : 'Create budget'}</button>
        </div>
      </form>
    </section>
  );
}
