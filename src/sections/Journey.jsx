import { SectionHeading } from '../components/SectionHeading';
import { JOURNEY_ITEMS } from '../data/journey';

export function Journey() {
  return (
    <section id="journey" className="section section--dark" aria-label="Journey">
      <div className="container">
        <SectionHeading
          index="06 // JOURNEY"
          title="Education &amp; Engineering Timeline"
          subtitle="Academic foundation, project milestones, and ongoing growth."
        />

        <div className="journey-asymmetric">
          <div className="timeline">
            {JOURNEY_ITEMS.map((item) => (
              <article key={item.id} className="timeline-item">
                <div className="timeline-item__top">
                  <span className="timeline-item__period">{item.period}</span>
                  <span className="tag tag--brass">{item.type}</span>
                </div>
                <h3 className="timeline-item__title">{item.title}</h3>
                <p className="timeline-item__org">{item.organization}</p>
                <p className="timeline-item__desc">{item.description}</p>
              </article>
            ))}
          </div>

          <aside className="journey-vignette" aria-label="Studio Visual Accent">
            <img
              src="/images/hero-pagoda.png"
              alt="Pixel art pagoda scene"
              className="journey-vignette__img"
              loading="lazy"
            />
            <div className="journey-vignette__caption">
              <span className="eyebrow">2024 – 2027</span>
              <p>Building steadily—one system, one commit, one milestone at a time.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
