import { Link } from 'react-router-dom';

export default function QuickActions() {
  return (
    <div className="quick">
      <Link className="btn primary" to="/expenses/new">Add expense</Link>
      <Link className="btn" to="/income">Add income</Link>
      <Link className="btn" to="/budget">Set budget</Link>
      <Link className="btn" to="/savings">Add savings</Link>
    </div>
  );
}
