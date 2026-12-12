import { Empty } from '@/components/common';
import DonutChart from '@/components/charts/DonutChart';

export default function SpendingSummary({ categories }) {
  return (
    <section className="card">
      <h2>Spending summary</h2>
      {categories.length === 0
        ? <Empty>Your category breakdown appears after your first expense this month.</Empty>
        : <DonutChart categories={categories} legendLimit={5} cutout="65%" />}
    </section>
  );
}
