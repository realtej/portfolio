import { SectionHeading } from '../components/SectionHeading';
import { STACK_CATEGORIES, STACK_LEVELS } from '../data/stack';

export function Stack() {
  return (
    <section id="stack" className="section" aria-label="Technology Stack">
      <div className="container">
        <SectionHeading
          index="TECHNICAL PANELS"
          title="SKILLS.EXE"
          subtitle="Technologies I am learning and using inside real projects."
        />

        <div className="stack-legend" aria-label="Proficiency Legend">
          {STACK_LEVELS.map((lvl) => (
            <span key={lvl.key} className="tag">
              <span className={`stack-dot stack-dot--${lvl.key}`} aria-hidden="true" />
              <span>{lvl.label}</span>
            </span>
          ))}
        </div>

        <div className="stack-bento">
          {STACK_CATEGORIES.map((category, idx) => {
            const hasActive = category.items.some((i) => i.level === 'active');
            const hasLearning = category.items.some((i) => i.level === 'learning');
            const badgeText = hasActive
              ? 'BUILDING WITH'
              : hasLearning
                ? 'CURRENTLY LEARNING'
                : 'EXPLORING';

            return (
              <article
                key={category.id}
                className={`stack-card ${idx % 2 === 0 ? 'tilt-left' : 'tilt-right'}`}
              >
                <div className="stack-card__bar">
                  <h3 className="stack-card__title">{category.title}</h3>
                  <span
                    className={`stack-status-badge ${
                      badgeText === 'CURRENTLY LEARNING'
                        ? 'stack-status-badge--crt'
                        : 'stack-status-badge--brass'
                    }`}
                  >
                    {badgeText}
                  </span>
                </div>

                <div className="skill-pill-grid">
                  {category.items.map((item) => (
                    <span
                      key={`${category.id}-${item.name}`}
                      className="skill-pill"
                      title={item.use}
                    >
                      <span
                        className={`stack-dot stack-dot--${item.level}`}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
