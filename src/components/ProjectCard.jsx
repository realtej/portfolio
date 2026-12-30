import { useState } from 'react';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'features', label: 'Features' },
];

export function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <article className="project-window">
      <div className="window-chrome">
        <div className="window-chrome__dots" aria-hidden="true">
          <span className="window-dot window-dot--red" />
          <span className="window-dot window-dot--amber" />
          <span className="window-dot window-dot--muted" />
        </div>
        <span className="window-chrome__title">{project.fileName}</span>
        <span className="tag tag--accent">{project.status}</span>
      </div>

      <div className="project-window__tabs" role="tablist" aria-label={`${project.name} views`}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`window-tab ${activeTab === tab.key ? 'window-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="project-window__body">
        <div className="project-card__top">
          <div>
            <span className="eyebrow">{project.category}</span>
            <h3 className="project-card__title" style={{ marginTop: '4px' }}>
              {project.name}
            </h3>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {project.code}
          </span>
        </div>

        {activeTab === 'overview' && (
          <>
            <p className="project-card__desc">{project.description}</p>
            <div className="project-card__tags" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </>
        )}

        {activeTab === 'architecture' && (
          <div className="arch-snippet">
            {project.architecture.map((line, index) => (
              <div key={index} className="code-line">
                <span className="code-line__num">{index + 1}</span>
                <code className="code-line__text">{line}</code>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'features' && (
          <ul className="bullet-list">
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="project-card__footer">
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          {project.repoUrl ? 'Public Repository' : 'Private Repo · Active Build'}
        </span>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <GithubIcon size={14} />
              <span>Repo</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <span>Live</span>
              <ArrowUpRightIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
