import { useState } from 'react';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_ITEMS = [
  { id: 'home', icon: '⌂', label: 'HOME' },
  { id: 'about', icon: '▣', label: 'ABOUT' },
  { id: 'projects', icon: '◆', label: 'PROJECTS' },
  { id: 'stack', icon: '⚡', label: 'STACK' },
  { id: 'achievements', icon: '★', label: 'ACHIEVEMENTS' },
  { id: 'journey', icon: '◈', label: 'JOURNEY' },
  { id: 'worklog', icon: '▤', label: 'WORK LOG' },
  { id: 'contact', icon: '◇', label: 'CONTACT' },
];

export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand">
            <span>REALTEJ.EXE</span>
          </a>

          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar__link ${
                    activeSection === item.id ? 'navbar__link--active' : ''
                  }`}
                >
                  <span className="navbar__link-num" aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'cozy light'} theme`}
              title={`Switch to ${theme === 'light' ? 'Dark Studio' : 'Cozy Light'} theme`}
            >
              <span className="theme-toggle__dot" aria-hidden="true" />
              <span>{theme === 'light' ? 'Dark' : 'Cozy'}</span>
            </button>

            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-drawer__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="mobile-drawer__link"
                onClick={handleLinkClick}
              >
                <span className="navbar__link-num" aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
