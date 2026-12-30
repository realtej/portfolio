import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { STACK_CATEGORIES, STACK_LEVELS } from '../data/stack';

const LEVEL_LABELS = {
  active: 'Actively Using',
  learning: 'Learning',
  exploring: 'Experimenting With',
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
    <section id="stack" className="section section--gallery" aria-label="Technology Stack">
      <div className="container">
        <div className="stack-asymmetric">
          <div className="stack-aside">
            <SectionHeading
              index="04 // STACK"
              title="Tools, Languages &amp; Explorations"
              subtitle="Hover or focus any logo to inspect its role and how I use it today."
            />

            <div className="stack-legend" aria-label="Proficiency Legend">
              {STACK_LEVELS.map((lvl) => (
                <span key={lvl.key} className="tag tag--light">
                  <span className={`stack-dot stack-dot--${lvl.key}`} aria-hidden="true" />
                  <span>{lvl.label}</span>
                </span>
              ))}
            </div>

            <div className="stack-botanical-note">
              <img
                src="/images/pixel-ivy.png"
                alt=""
                className="stack-botanical-note__img"
                aria-hidden="true"
              />
              <p>
                Grouped by domain—distinguishing daily tools from technologies I am actively
                learning or experimenting with.
              </p>
            </div>
          </div>

          <div className="stack-bento">
            {STACK_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className={`stack-card ${idx % 2 === 0 ? 'tilt-left' : 'tilt-right'}`}
              >
                <div className="stack-card__bar">
                  <h3 className="stack-card__title">{category.title}</h3>
                  <span className="mono" style={{ fontSize: '0.68rem', opacity: 0.8 }}>
                    {category.items.length} TOOLS
                  </span>
                </div>
                <div className="tech-logo-grid">
                  {category.items.map((item) => (
                    <TechLogoTile key={`${category.id}-${item.name}`} item={item} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
