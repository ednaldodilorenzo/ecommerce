export default function TypographyPage() {
  return (
    <div className="doc-card">
      {[
        ["Display", "48px / 1.1", "Good design. Better shopping."],
        ["Heading 1", "36px / 1.2", "Everyday, elevated."],
        ["Heading 2", "24px / 1.3", "Thoughtfully made essentials"],
        [
          "Body",
          "16px / 1.6",
          "Comfortable reading at every step of the shopping journey.",
        ],
        ["Caption", "12px / 1.5", "FREE SHIPPING OVER $100"],
      ].map(([n, s, t], i) => (
        <div className="type-row" key={n}>
          <label>
            {n}
            <small>{s}</small>
          </label>
          <div style={{ fontSize: [48, 36, 24, 16, 12][i] }}>{t}</div>
        </div>
      ))}
      <p>
        Font family: system sans-serif. Use weights 400, 500, 600, and 700.
        Prices use tabular numerals.
      </p>
    </div>
  );
}
