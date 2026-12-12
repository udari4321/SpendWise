import Notice from './Notice';

export default function Loading({ error }) {
  return error ? <Notice>{error}</Notice> : <div className="muted pad">Loading…</div>;
}
