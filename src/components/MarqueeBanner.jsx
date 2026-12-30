const MARQUEE_ITEMS = [
  'SYSTEMS THINKING',
  'FULL STACK ENGINEERING',
  'SPRING BOOT & JAVA',
  'REACT & JAVASCRIPT',
  'IOT HARDWARE',
  'LOCAL AI & AUTOMATION',
  'PUNE, INDIA',
  'ALWAYS BUILDING',
];

export function MarqueeBanner() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <span key={index} className="marquee-item">
            <span className="marquee-dot">✦</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
