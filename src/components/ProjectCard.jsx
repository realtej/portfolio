import { useState } from 'react';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'console', label: 'Console' },
  { key: 'features', label: 'Features' },
];

export function ProjectCard({ project, index = 0 }) {
  const [activeTab, setActiveTab] = useState('overview');
  const tiltClass = index % 2 === 0 ? 'tilt-left' : 'tilt-right';

  return (
    <article className={`project-window ${tiltClass}`}>
      <div className="window-chrome">
        <div className="window-chrome__dots" aria-hidden="true">
          <span className="window-dot window-dot--red" />
          <span className="window-dot window-dot--amber" />
          <span className="window-dot window-dot--olive" />
        </div>
        <span className="window-chrome__title">{project.fileName}</span>
        <span className="tag tag--brass">[ {project.status} ]</span>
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
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--brass-bright)' }}>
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
            {project.architecture.map((line, lineIdx) => (
              <div key={lineIdx} className="code-line">
                <span className="code-line__num">{lineIdx + 1}</span>
                <code className="code-line__text">{line}</code>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'console' && (
          <div className="crt-screen" aria-label={`${project.name} console output`}>
            {project.consoleOutput.map((line, lineIdx) => (
              <p key={lineIdx} className="crt-line">
                {line}
              </p>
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
        <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-light-muted)' }}>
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
