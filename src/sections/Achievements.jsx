import { useState } from 'react';
import { ArrowUpRightIcon, CloseIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES } from '../data/achievements';

export function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="achievements" className="section section--beige" aria-label="Achievements and Certificates">
      <div className="container">
        <SectionHeading
          index="05 // ACHIEVEMENTS"
          title="Achievements &amp; Certificates"
          subtitle="Verified credentials, academic milestones, and a structured vault for upcoming certifications."
        />

        <div className="worklog-filters" role="group" aria-label="Filter achievements by category">
          {ACHIEVEMENT_CATEGORIES.map((category) => (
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

        <div className="achievements-grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`achievement-card ${
                item.isPlaceholder ? 'achievement-card--placeholder' : ''
              }`}
            >
              <div className="achievement-card__top">
                <span className="tag tag--accent">{item.category}</span>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {item.date}
                </span>
              </div>

              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__issuer">{item.issuer}</p>
              <p className="achievement-card__summary">{item.summary}</p>

              <div className="achievement-card__footer">
                <span className="tag">{item.credentialId}</span>
                {item.fileUrl ? (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setPreviewItem(item)}
                  >
                    <span>View Certificate</span>
                    <ArrowUpRightIcon size={14} />
                  </button>
                ) : (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {item.isPlaceholder ? 'Slot Ready' : 'Verified Record'}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {previewItem && (
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={previewItem.title}
            onClick={() => setPreviewItem(null)}
          >
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-dialog__header">
                <div>
                  <span className="eyebrow">{previewItem.issuer}</span>
                  <h3 className="lightbox-dialog__title">{previewItem.title}</h3>
                </div>
                <button
                  type="button"
                  className="btn btn--ghost"
                  aria-label="Close certificate preview"
                  onClick={() => setPreviewItem(null)}
                >
                  <CloseIcon size={18} />
                </button>
              </div>
              <div className="lightbox-dialog__body">
                {previewItem.fileUrl?.endsWith('.pdf') ? (
                  <iframe
                    src={previewItem.fileUrl}
                    title={previewItem.title}
                    style={{ width: '100%', height: '65vh', border: 'none' }}
                  />
                ) : (
                  <img
                    src={previewItem.fileUrl}
                    alt={previewItem.title}
                    className="lightbox-dialog__img"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
