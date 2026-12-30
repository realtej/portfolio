export function SectionDivider({ marker }) {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="container section-divider__inner">
        <span className="section-divider__line" />
        <span className="section-divider__node">
          <span className="section-divider__diamond" />
          <span>{marker}</span>
        </span>
        <span className="section-divider__line" />
      </div>
    </div>
  );
}
