const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 96}%`,
  top: `${(i * 23 + 11) % 90}%`,
  delay: `${(i * 0.7).toFixed(1)}s`,
  duration: `${8 + (i % 5) * 2}s`,
}));

const RAIN_DROPS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 13 + 3) % 98}%`,
  delay: `${((i * 0.17) % 1.4).toFixed(2)}s`,
  duration: `${0.75 + (i % 4) * 0.15}s`,
}));

export function LivingBackdrop({ timeOfDay, weather, lampOn }) {
  const isNight = timeOfDay === 'night';

  return (
    <div className="living-backdrop" aria-hidden="true">
      <div className={`ambient-spill ${lampOn ? 'is-on' : 'is-off'}`} />

      {weather === 'rain' && (
        <div className="rain-layer">
          {RAIN_DROPS.map((drop) => (
            <span
              key={drop.id}
              className="rain-drop"
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
        </div>
      )}

      <div className="particle-layer">
        {DUST_PARTICLES.map((p) => (
          <span
            key={p.id}
            className={isNight ? 'firefly-particle' : 'dust-particle'}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}
