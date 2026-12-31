const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__foliage-band" aria-hidden="true" />
      <div className="container footer__inner">
        <div>
          <p className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>
            REALTEJ // Sarthak Bhujbal
          </p>
          <p className="eyebrow" style={{ marginTop: '4px' }}>
            Pune, India · Built with React &amp; Vite · {CURRENT_YEAR}
          </p>
        </div>

        <p className="footer__quote">
          “Talk is cheap. Show me the code.” — Linus Torvalds
        </p>
      </div>
    </footer>
  );
}
