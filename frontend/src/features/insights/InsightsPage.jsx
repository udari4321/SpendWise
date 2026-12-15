import { useMemo } from 'react';
import { reportsApi } from '@/api/reports';
import { useLoad } from '@/hooks/useLoad';
import { Loading, PageHead } from '@/components/common';

const ICON = { tip: '💡', trend: '📈', success: '✅', warning: '⚠️', info: 'ℹ️' };

export default function InsightsPage() {
  const { data, error } = useLoad(reportsApi.insights);
  // Insights are calculated fresh each time the page loads, so this is the time they were generated
  const when = useMemo(() => new Date(), [data]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!data) return <Loading error={error} />;
  const time = when.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const date = when.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <>
      <PageHead title="Spending insights" sub="Simple observations calculated from your own records." />
      <div className="day-chip">Today · {date}</div>
      <div className="insights">
        {data.items.map((i, k) => (
          <div key={k} className={'insight ' + i.type} tabIndex={0}>
            <span>{ICON[i.type]}</span>
            <div className="insight-body">
              <p>{i.text}</p>
              <time className="insight-time" dateTime={when.toISOString()}>{time}</time>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}