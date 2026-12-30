import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { WORKLOG_CATEGORIES, WORKLOG_ENTRIES } from '../data/worklog';

export function WorkLog() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEntries =
    selectedCategory === 'All'
      ? WORKLOG_ENTRIES
      : WORKLOG_ENTRIES.filter((entry) => entry.category === selectedCategory);

  return (
    <section id="worklog" className="section section--cream" aria-label="WorkLog">
      <div className="container">
        <div className="worklog-asymmetric">
          <div className="worklog-rail">
            <SectionHeading
              index="07 // WORKLOG"
              title="Development Journal"
              subtitle="Notes, architecture decisions, and experiments maintained in structured data."
            />

            <div className="worklog-filters" role="group" aria-label="Filter WorkLog by category">
              {WORKLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${
                    selectedCategory === category ? 'filter-btn--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="worklog-list">
            {filteredEntries.map((entry) => (
              <article key={entry.id} className="worklog-entry">
                <div className="worklog-entry__meta">
                  <time dateTime={entry.date}>{entry.date}</time>
                  <span>·</span>
                  <span className="tag tag--olive">{entry.project}</span>
                  <span className="tag tag--light">{entry.category}</span>
                </div>
                <h3 className="worklog-entry__title">{entry.title}</h3>
                <p className="worklog-entry__body">{entry.notes}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
