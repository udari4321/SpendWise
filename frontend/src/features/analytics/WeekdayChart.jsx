import { Bar } from 'react-chartjs-2';

export default function WeekdayChart({ weekdays }) {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ data: weekdays, backgroundColor: '#12a594', borderRadius: 6 }],
  };
  return (
    <section className="card">
      <h2>Spending by weekday</h2>
      <Bar data={data} options={{ plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />
    </section>
  );
}
