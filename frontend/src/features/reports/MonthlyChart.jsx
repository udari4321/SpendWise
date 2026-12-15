import { Bar } from 'react-chartjs-2';
import { Empty } from '@/components/common';

export default function MonthlyChart({ months }) {
  const data = {
    labels: months.map((m) => m.label),
    datasets: [
      { label: 'Income', data: months.map((m) => m.income), backgroundColor: '#5b7fe8', borderRadius: 6 },
      { label: 'Expenses', data: months.map((m) => m.expenses), backgroundColor: '#12a594', borderRadius: 6 },
      { label: 'Savings', data: months.map((m) => m.savings), backgroundColor: '#8e6cd8', borderRadius: 6 },
    ],
  };
  return (
    <section className="card">
      <h2>Income, expenses and savings by month</h2>
      {months.length === 0 ? <Empty>Pick a valid date range.</Empty> : <Bar data={data} options={{ scales: { y: { beginAtZero: true } } }} />}
    </section>
  );
}