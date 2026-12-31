export function SectionHeading({ index, title, subtitle }) {
  return (
    <header className="section-heading">
      <div className="section-heading__top">
        <span className="section-heading__flower" aria-hidden="true">✿</span>
        <h2 className="section-heading__title">{title}</h2>
        <span className="section-heading__badge">[ {index} ]</span>
      </div>
      <div className="section-heading__rule" aria-hidden="true" />
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  );
}
