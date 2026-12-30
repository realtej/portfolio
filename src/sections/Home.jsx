import { HeroTerminal } from '../components/HeroTerminal';
import { SocialLinks } from '../components/SocialLinks';

export function Home() {
  return (
    <section id="home" className="section section--hero is-visible" aria-label="Home">
      <div className="container">
        <div className="hero-banner-wrap">
          <img
            src="/assets/web-banner.png"
            alt="REALTEJ abstract monochrome web banner"
            className="hero-banner-img"
          />
          <div className="hero-banner-meta">
            <span className="status-pill">
              <span className="status-dot status-dot--pulse" aria-hidden="true" />
              <span>Building CartVia &amp; T.H.E.I.A · Open to collaboration</span>
            </span>
            <span>PUNE, INDIA · @REALTEJ</span>
          </div>
        </div>

        <div className="hero-grid">
          <div>
            <img
              src="/assets/realtej-jagged.png"
              alt="REALTEJ wordmark"
              className="hero-wordmark"
            />
            <h1 className="hero-name">Sarthak Bhujbal</h1>
            <p className="hero-role">Aspiring Full Stack Developer · @realtej</p>
            <p className="hero-tagline">
              Curious mind with a keyboard, building connected systems across web, mobile,
              local AI, and hardware—driven by understanding how every layer fits together.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn--primary">
                Explore Projects
              </a>
              <a href="#worklog" className="btn">
                Read WorkLog
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get in Touch
              </a>
            </div>

            <div className="caution-box" style={{ marginBottom: '22px' }}>
              <img
                src="/assets/spider-motif.svg"
                alt=""
                className="caution-box__icon"
                aria-hidden="true"
              />
              <div>
                <p className="caution-box__quote">“I sense a bug in the vicinity.”</p>
                <p className="caution-box__note">
                  Code is never finished, it only gets better — built with curiosity,
                  systems thinking, and persistence.
                </p>
              </div>
            </div>

            <SocialLinks />
          </div>

          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
