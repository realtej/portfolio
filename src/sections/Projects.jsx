import { useEffect, useState } from 'react';
import { DesktopWindow } from '../components/DesktopWindow';
import { FileExplorer } from '../components/FileExplorer';
import { ArrowUpRightIcon } from '../components/Icons';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { PROJECTS } from '../data/projects';

export function Projects() {
  const [ghProfile, setGhProfile] = useState(null);
  const [ghRepos, setGhRepos] = useState([]);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHubData() {
      try {
        setGhLoading(true);
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/realtej'),
          fetch('https://api.github.com/users/realtej/repos?sort=updated&per_page=6'),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub public API rate limit or network error.');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (!cancelled) {
          setGhProfile(userData);
          setGhRepos(Array.isArray(reposData) ? reposData : []);
          setGhError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setGhError(err.message || 'Unable to load live GitHub data right now.');
        }
      } finally {
        if (!cancelled) {
          setGhLoading(false);
        }
      }
    }

    loadGitHubData();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <SectionHeading
          index="03 // PROJECTS"
          title="Selected Builds &amp; Active Systems"
          subtitle="Projects I am actively designing, building, and experimenting with—documented honestly without inflated claims."
        />

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div style={{ marginBottom: '36px' }}>
          <DesktopWindow title="EXPLORER.EXE — ~/realtej/workspace" badge="INTERACTIVE">
            <FileExplorer />
          </DesktopWindow>
        </div>

        <div className="oss-panel" aria-label="Open Source and GitHub Activity">
          <div className="oss-header">
            <div>
              <p className="eyebrow">Open Source &amp; Public GitHub</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginTop: '4px' }}>
                Public Repositories &amp; Activity
              </h3>
            </div>
            <a
              href="https://github.com/realtej"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <span>github.com/realtej</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>

          {ghLoading && (
            <p className="mono" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Fetching live public GitHub data for @realtej...
            </p>
          )}

          {ghError && !ghLoading && (
            <p className="mono" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {ghError} Visit{' '}
              <a
                href="https://github.com/realtej"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-primary)', textDecoration: 'underline' }}
              >
                github.com/realtej
              </a>{' '}
              directly for live repositories.
            </p>
          )}

          {!ghLoading && !ghError && ghProfile && (
            <>
              <div className="oss-stats">
                <div className="stat-box">
                  <div className="stat-box__val">{ghProfile.public_repos}</div>
                  <div className="stat-box__label">Public Repos</div>
                </div>
                <div className="stat-box">
                  <div className="stat-box__val">{ghProfile.followers}</div>
                  <div className="stat-box__label">Followers</div>
                </div>
                <div className="stat-box">
                  <div className="stat-box__val">{ghProfile.following}</div>
                  <div className="stat-box__label">Following</div>
                </div>
                <div className="stat-box">
                  <div className="stat-box__val">{ghProfile.public_gists}</div>
                  <div className="stat-box__label">Public Gists</div>
                </div>
              </div>

              <div className="oss-repos">
                {ghRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-item"
                  >
                    <div className="repo-item__name">{repo.name}</div>
                    <p className="repo-item__desc">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                    <div className="repo-item__meta">
                      <span>{repo.language || 'Markdown / Config'}</span>
                      <span>★ {repo.stargazers_count}</span>
                      <span>Forks: {repo.forks_count}</span>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
