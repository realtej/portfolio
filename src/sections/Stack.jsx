import { SectionHeading } from '../components/SectionHeading';
import { STACK_CATEGORIES, STACK_LEVELS } from '../data/stack';

export function Stack() {
  return (
    <section id="stack" className="section" aria-label="Technology Stack">
      <div className="container">
        <SectionHeading
          index="04 // STACK"
          title="Tools, Languages &amp; Explorations"
          subtitle="Grouped by domain and marked honestly by how I use each technology today."
        />

        <div className="stack-legend" aria-label="Proficiency Legend">
          {STACK_LEVELS.map((lvl) => (
            <span key={lvl.key} className="tag">
              <span className={`stack-dot stack-dot--${lvl.key}`} aria-hidden="true" />
              <span>{lvl.label}</span>
            </span>
          ))}
        </div>

        <div className="stack-grid">
          {STACK_CATEGORIES.map((category) => (
            <article key={category.id} className="stack-card">
              <h3 className="stack-card__title">{category.title}</h3>
              <div className="stack-items">
                {category.items.map((item) => (
                  <span key={`${category.id}-${item.name}`} className="stack-pill">
                    <span
                      className={`stack-dot stack-dot--${item.level}`}
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
