import { useState } from 'react';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

export function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-card">
      <div className="project-card__media">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '3px' }}
          />
        ) : (
          <div className="project-card__blueprint">
            <span className="project-card__code">{project.code}</span>
            <span className="project-card__cat">{project.category}</span>
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <h3 className="project-card__title">{project.name}</h3>
          <span className="tag tag--accent">{project.status}</span>
        </div>

        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tags" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        {expanded && (
          <div className="project-card__details">
            <p className="eyebrow" style={{ marginBottom: '8px' }}>
              Key Focus &amp; Architecture
            </p>
            <ul className="bullet-list">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="project-card__footer">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? 'Hide Details' : 'Inspect Details'}
        </button>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <GithubIcon size={14} />
              <span>Repo</span>
            </a>
          ) : (
            <span className="tag" title="Repository is currently private while in development">
              Private Repo
            </span>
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
