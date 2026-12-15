import { rangePreset } from './rangePresets';

export default function RangePicker({ range, onChange, onPrint, canPrint }) {
  return (
    <>
      <div className="page-actions" style={{ marginBottom: '1rem' }}>
        <button className="btn" onClick={() => onChange(rangePreset('month'))}>This month</button>
        <button className="btn" onClick={() => onChange(rangePreset('3m'))}>Last 3 months</button>
        <button className="btn" onClick={() => onChange(rangePreset('year'))}>This year</button>
      </div>
      <div className="filters">
        <label>From <input type="date" value={range[0]} onChange={(e) => onChange([e.target.value, range[1]])} /></label>
        <label>To <input type="date" value={range[1]} onChange={(e) => onChange([range[0], e.target.value])} /></label>
        <button className="btn" onClick={onPrint} disabled={!canPrint}>Print / Save as PDF</button>
      </div>
    </>
  );
}