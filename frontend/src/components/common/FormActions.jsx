// Cancel + submit button row used at the bottom of forms
export default function FormActions({ onCancel, busy, label = 'Save', className = '' }) {
  return (
    <div className={'form-actions ' + className}>
      {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
      <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : label}</button>
    </div>
  );
}
