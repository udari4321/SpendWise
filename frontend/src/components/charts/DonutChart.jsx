import { Doughnut } from 'react-chartjs-2';
import { PALETTE } from '@/charts/setup';

// Doughnut + legend for a list of { category_id, name, total, percent }
export default function DonutChart({ categories, legendLimit, center, cutout = '62%' }) {
  const data = {
    labels: categories.map((c) => c.name),
    datasets: [{ data: categories.map((c) => c.total), backgroundColor: PALETTE, borderWidth: 0 }],
  };
  return (
    <div className="donut-wrap">
      <div className="donut">
        <Doughnut data={data} options={{ cutout, plugins: { legend: { display: false } } }} />
        {center && <div className="donut-mid">{center}</div>}
      </div>
      <ul className="legend">
        {categories.slice(0, legendLimit).map((c, i) => (
          <li key={c.category_id}><i style={{ background: PALETTE[i % PALETTE.length] }} />{c.name}<b>{Math.round(c.percent)}%</b></li>
        ))}
      </ul>
    </div>
  );
}
