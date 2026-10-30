export default function DesignPrinciplesPage() {
  return (
    <div className="principle-grid">
      {[
        [
          "01",
          "Clarity builds confidence",
          "Show price, availability, delivery costs, and return terms before asking for a decision.",
        ],
        [
          "02",
          "Keep the journey moving",
          "Preserve shopping context, provide immediate feedback, and keep the next step obvious.",
        ],
        [
          "03",
          "Consistency feels effortless",
          "Use shared tokens and components across catalog, customer, and checkout experiences.",
        ],
        [
          "04",
          "Make room for everyone",
          "Support keyboards, descriptive labels, visible focus, readable text, and reduced motion.",
        ],
      ].map(([n, t, d]) => (
        <article className="doc-card" key={n}>
          <span className="eyebrow">{n}</span>
          <h2>{t}</h2>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
}
