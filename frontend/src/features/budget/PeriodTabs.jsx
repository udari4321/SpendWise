import { BUDGET_PERIODS } from '@/utils/constants';

export default function PeriodTabs({ period, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {BUDGET_PERIODS.map((p) => (
        <button key={p} role="tab" aria-selected={p === period} className={p === period ? 'on' : ''} onClick={() => onChange(p)}>
          {p[0].toUpperCase() + p.slice(1)}
        </button>
      ))}
    </div>
  );
}
