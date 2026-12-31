import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { STACK_CATEGORIES, STACK_LEVELS } from '../data/stack';

const LEVEL_LABELS = {
  active: 'BUILDING WITH',
  learning: 'CURRENTLY LEARNING',
  exploring: 'EXPLORING',
};

function TechLogoTile({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="tech-tile" tabIndex={0} aria-label={`${item.name}: ${item.use}`}>
      <span
        className={`tech-tile__dot stack-dot stack-dot--${item.level}`}
        aria-hidden="true"
      />

      {!imgFailed ? (
        <img
          src={item.icon}
          alt={item.name}
          className="tech-tile__logo"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="tech-tile__fallback">
          {item.name.slice(0, 2).toUpperCase()}
        </span>
      )}

      <div className="tech-popover" role="tooltip">
        <div className="tech-popover__header">
          <span className="tech-popover__name">{item.name}</span>
          <span className={`tech-popover__level tech-popover__level--${item.level}`}>
            {LEVEL_LABELS[item.level]}
          </span>
        </div>
        <p className="tech-popover__use">{item.use}</p>
      </div>
    </div>
  );
}

export function Stack() {
  return (
    <section id="stack" className="section" aria-label="Technology Stack">
      <div className="container">
        <SectionHeading
          index="TECHNICAL PANELS"
          title="SKILLS.EXE"
          subtitle="Technologies I am learning and using inside real projects. Hover or focus any logo to inspect its role."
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
                <div className="tech-logo-grid">
                  {category.items.map((item) => (
                    <TechLogoTile key={`${category.id}-${item.name}`} item={item} />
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
