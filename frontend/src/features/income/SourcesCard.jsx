import { money } from '@/utils/format';

export default function SourcesCard({ sources }) {
  return (
    <section className="card">
      <h2>Income sources</h2>
      {sources.length === 0 ? <p className="muted">Sources you use appear here with totals.</p> : (
        <ul className="list">{sources.map((s) => <li key={s.source}><span>{s.source}</span><b>{money(s.total)}</b></li>)}</ul>
      )}
    </section>
  );
}
