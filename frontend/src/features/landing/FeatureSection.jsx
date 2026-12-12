import { FEATURES } from './content';

export default function FeatureSection() {
  return (
    <section id="features" className="land-section">
      <h2>Everything a student budget needs</h2>
      <div className="feature-grid">
        {FEATURES.map(([icon, title, text]) => (
          <div key={title} className="card feature-card" tabIndex={0}>
            <span className="feature-icon" aria-hidden="true">{icon}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
