export default function Progress({ percent = 0, status = 'ok' }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
      <div className={'progress-bar ' + status} style={{ width: Math.min(100, percent) + '%' }} />
    </div>
  );
}
