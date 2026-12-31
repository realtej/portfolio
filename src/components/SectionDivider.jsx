export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="container section-divider__inner">
        <span className="section-divider__double-line" />
        <img
          src="/images/plants/vine-garland.png"
          alt=""
          className="section-divider__vine"
        />
        <span className="section-divider__double-line" />
      </div>
    </div>
  );
}
