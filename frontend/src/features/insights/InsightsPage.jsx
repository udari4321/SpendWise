import { reportsApi } from '@/api/reports';
import { useLoad } from '@/hooks/useLoad';
import { Loading, PageHead } from '@/components/common';

const ICON = { tip: '💡', trend: '📈', success: '✅', warning: '⚠️', info: 'ℹ️' };

export default function InsightsPage() {
  const { data, error } = useLoad(reportsApi.insights);
  if (!data) return <Loading error={error} />;
  return (
    <>
      <PageHead title="Spending insights" sub="Simple observations calculated from your own records." />
      <div className="insights">
        {data.items.map((i, k) => <div key={k} className={'insight ' + i.type} tabIndex={0}><span>{ICON[i.type]}</span><p>{i.text}</p></div>)}
      </div>
    </>
  );
}
