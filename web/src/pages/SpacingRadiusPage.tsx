export default function SpacingRadiusPage() {
  return (
    <div className="doc-card">
      <h2>4px spacing foundation</h2>
      {[4, 8, 12, 16, 24, 32, 48, 64].map((n) => (
        <div className="space-row" key={n}>
          <code>space-{n / 4}</code>
          <i style={{ width: n * 4 }} />
          <span>{n}px</span>
        </div>
      ))}
      <h2>Corner radius</h2>
      <div className="radius-grid">
        {[4, 8, 12, 16].map((n) => (
          <div key={n} style={{ borderRadius: n }}>
            {n}px
          </div>
        ))}
      </div>
      <p>
        Controls: 8px · Cards: 12px · Dialogs: 16px · Minimum touch target:
        44px.
      </p>
    </div>
  );
}
