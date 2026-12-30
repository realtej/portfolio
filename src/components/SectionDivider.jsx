export function SectionDivider({ marker, variant = 'light' }) {
  return (
    <div className={`section-divider section-divider--${variant}`} aria-hidden="true">
      <div className="container section-divider__inner">
        <span className="section-divider__double-line" />
        <span className="section-divider__node">
          <span>✦</span>
          <span>{marker}</span>
          <span>✦</span>
        </span>
        <span className="section-divider__double-line" />
      </div>
    </div>
  );
}
