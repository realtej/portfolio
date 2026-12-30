export function SectionHeading({ index, title, subtitle }) {
  return (
    <header className="section-heading">
      <span className="section-heading__index">{index}</span>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  );
}
