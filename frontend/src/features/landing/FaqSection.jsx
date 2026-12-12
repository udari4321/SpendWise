import { FAQ } from './content';

export default function FaqSection() {
  return (
    <section id="faq" className="land-section narrow">
      <h2>Questions</h2>
      {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  );
}
