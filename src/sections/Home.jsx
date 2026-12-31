import { HeroTerminal } from '../components/HeroTerminal';
import { SocialLinks } from '../components/SocialLinks';

export function Home() {
  return (
    <section id="home" className="section section--hero is-visible" aria-label="Home">
      <div className="container">
        <div className="hero-top-strip">
          <span className="status-pill">
            <span className="status-dot status-dot--pulse" aria-hidden="true" />
            <span>Building CartVia &amp; T.H.E.I.A · Open to collaboration</span>
          </span>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            PUNE, INDIA · @REALTEJ
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-identity">
            <div className="hero-eyebrow-row">
              <span className="scrapbook-stamp">EDITION // 2026</span>
              <span className="scrapbook-stamp scrapbook-stamp--olive">FULL STACK</span>
              <span className="scrapbook-stamp scrapbook-stamp--brass">PUNE, IN</span>
            </div>

            <h1 className="hero-brand-wrap">
              <img
                src="/assets/realtej-jagged.png"
                alt="REALTEJ"
                className="hero-jagged-logo"
              />
            </h1>

            <p className="hero-name-small">
              Sarthak <span className="hero-name__serif">Bhujbal</span>
            </p>

            <p className="hero-role">
              Aspiring Full Stack Developer · Systems &amp; Creative Software
            </p>

            <p className="hero-tagline">
              A curious mind with a keyboard, building connected systems across web, mobile,
              local AI, and hardware—driven by understanding how every layer fits together.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn--olive">
                Explore Projects
              </a>
              <a href="#worklog" className="btn">
                Read WorkLog
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get in Touch
              </a>
            </div>

            <div className="caution-note">
              <img
                src="/assets/spider-motif.svg"
                alt=""
                className="caution-note__icon"
                aria-hidden="true"
              />
              <div>
                <p className="caution-note__quote">“I sense a bug in the vicinity.”</p>
                <p className="caution-note__sub">
                  Code is never finished, it only gets better — built with curiosity &amp; persistence.
                </p>
              </div>
            </div>

            <SocialLinks />
          </div>

          <div className="hero-studio-col">
            <HeroTerminal />
            <div className="mini-widget tilt-right" aria-label="Studio status widget">
              <span className="mini-widget__label">SYS.UPTIME</span>
              <span className="mini-widget__val">2024–2027 · Diploma CS</span>
              <span className="tag tag--olive">ONLINE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
