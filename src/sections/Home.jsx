import { useState } from 'react';
import { HeroTerminal } from '../components/HeroTerminal';

const SYSTEM_STATUS = [
  { label: 'SYSTEM STATUS:', value: 'ONLINE' },
  { label: 'BUILD:', value: '2026.12' },
  { label: 'MODE:', value: 'LEARNING / DEVELOPMENT' },
  { label: 'LOCATION:', value: 'PUNE, INDIA' },
  { label: 'STATUS:', value: 'CURRENTLY BUILDING' },
  { label: 'UPTIME:', value: 'LEARNING DAILY' },
];

export function Home() {
  const [showTerminal, setShowTerminal] = useState(false);

  return (
    <section id="home" className="section section--hero is-visible" aria-label="Home">
      <div className="container">
        <div className="hero-exe-window">
          <img
            src="/images/plants/vine-hanging-left.png"
            alt=""
            className="hero-vine-left"
            aria-hidden="true"
          />
          <img
            src="/images/plants/vine-corner-right.png"
            alt=""
            className="hero-vine-right"
            aria-hidden="true"
          />
          <div className="hero-exe-main">
            <p className="hero-cmd-path">
              C:\USERS\REALTEJ\PORTFOLIO\&gt; RUN REALTEJ.EXE
            </p>

            <h1 className="hero-exe-title">REALTEJ.EXE</h1>
            <p className="hero-exe-subtitle">ASPIRING FULL STACK DEVELOPER</p>

            <p className="hero-exe-stack">
              JAVA · KOTLIN · PYTHON · C++ · JAVASCRIPT
            </p>
            <p className="hero-exe-focus">
              BUILDING SOFTWARE / AI / IOT / MOBILE SYSTEMS
            </p>

            <div className="hero-actions">
              <a href="#about" className="btn btn--primary">
                [ ENTER SYSTEM ]
              </a>
              <a href="#contact" className="btn">
                ◇ CONTACT
              </a>
              <button
                type="button"
                className="btn"
                onClick={() => setShowTerminal((prev) => !prev)}
                aria-expanded={showTerminal}
              >
                {showTerminal ? '[ HIDE TERMINAL ]' : '>_ TERMINAL'}
              </button>
            </div>
          </div>

          {showTerminal && (
            <div className="hero-exe-terminal">
              <HeroTerminal />
            </div>
          )}

          <div className="hero-status-box" aria-label="System Status Grid">
            {SYSTEM_STATUS.map((item) => (
              <div key={item.label} className="hero-status-cell">
                <span className="hero-status-cell__label">{item.label}</span>
                <span className="hero-status-cell__value">
                  <span className="hero-status-dot" aria-hidden="true" />
                  <span>{item.value}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
