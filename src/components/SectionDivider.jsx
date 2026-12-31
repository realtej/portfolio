export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="container section-divider__inner">
        <span className="section-divider__double-line" />
        <span className="section-divider__stars">✿ ✦ ✿</span>
        <span className="section-divider__double-line" />
      </div>
    </div>
  );
}
