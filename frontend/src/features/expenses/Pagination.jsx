import { money } from '@/utils/format';

export default function Pagination({ data, page, onPage }) {
  return (
    <div className="between pager">
      <span className="muted">{data.total} expense{data.total === 1 ? '' : 's'} · total <b>{money(data.sum)}</b></span>
      <span>
        <button className="btn" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
        <span className="pad">Page {data.page} of {data.pages}</span>
        <button className="btn" disabled={page >= data.pages} onClick={() => onPage(page + 1)}>Next</button>
      </span>
    </div>
  );
}
