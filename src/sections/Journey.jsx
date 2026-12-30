import { SectionHeading } from '../components/SectionHeading';
import { JOURNEY_ITEMS } from '../data/journey';

export function Journey() {
  return (
    <section id="journey" className="section" aria-label="Journey">
      <div className="container">
        <SectionHeading
          index="05 // JOURNEY"
          title="Education &amp; Engineering Timeline"
          subtitle="Academic foundation, project milestones, and upcoming certifications."
        />

        <div className="timeline">
          {JOURNEY_ITEMS.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-item__top">
                <span className="timeline-item__period">{item.period}</span>
                <span className="tag">{item.type}</span>
              </div>
              <h3 className="timeline-item__title">{item.title}</h3>
              <p className="timeline-item__org">{item.organization}</p>
              <p className="timeline-item__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
