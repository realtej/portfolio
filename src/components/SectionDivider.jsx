export function SectionDivider({ marker, variant = 'light' }) {
  return (
    <div className={`section-divider section-divider--${variant}`} aria-hidden="true">
      <div className="container section-divider__inner">
        <span className="section-divider__line" />
        <span className="section-divider__node">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="section-divider__leaf"
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
          <span>{marker}</span>
        </span>
        <span className="section-divider__line" />
      </div>
    </div>
  );
}
