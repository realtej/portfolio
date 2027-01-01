import { useEffect, useRef, useState } from 'react';

const WEATHER_ORDER = ['clear', 'rain', 'breeze'];

export function StudioDesk({
  timeOfDay,
  onChangeTime,
  weather,
  onCycleWeather,
  lampOn,
  onToggleLamp,
  onToggleTerminal,
  terminalOpen,
}) {
  const [clock, setClock] = useState(() => new Date());
  const [uptimeSec, setUptimeSec] = useState(0);
  const [plantOffset, setPlantOffset] = useState({ x: 0, y: 0 });
  const [mugSteam, setMugSteam] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [secretNote, setSecretNote] = useState(null);

  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const plantRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date());
      setUptimeSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleAmbientMusic = () => {
    if (!musicOn) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        const master = ctx.createGain();
        master.gain.value = 0.04;
        master.connect(ctx.destination);

        // Warm cozy chord drone (Fmaj7: F3, A3, C4, E4)
        const freqs = [174.61, 220.0, 261.63, 329.63];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = f;
          const g = ctx.createGain();
          g.gain.value = 0.22 / (idx + 1);
          osc.connect(g);
          g.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainRef.current = master;
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      setMusicOn(false);
    }
  };

  const handlePlantMove = (event) => {
    if (!plantRef.current) return;
    const rect = plantRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / 22;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / 22;
    setPlantOffset({
      x: Math.max(-8, Math.min(8, dx)),
      y: Math.max(-5, Math.min(5, dy)),
    });
  };

  const resetPlant = () => setPlantOffset({ x: 0, y: 0 });

  const formatTime = clock.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formatUptime = `${String(Math.floor(uptimeSec / 60)).padStart(2, '0')}m ${String(
    uptimeSec % 60
  ).padStart(2, '0')}s`;

  return (
    <div className="studio-scene" aria-label="Interactive Developer Room">
      {/* Top Room Controls: Time-of-Day Timeline & Light Switch */}
      <div className="studio-controls-bar">
        <div className="time-timeline" role="group" aria-label="Environmental Time">
          {['morning', 'afternoon', 'night'].map((phase) => (
            <button
              key={phase}
              type="button"
              className={`timeline-pill ${timeOfDay === phase ? 'is-active' : ''}`}
              onClick={() => onChangeTime(phase)}
            >
              {phase === 'morning' ? '☀ Morning' : phase === 'afternoon' ? '⛅ Afternoon' : '☾ Night'}
            </button>
          ))}
        </div>

        <div className="room-switches">
          <button
            type="button"
            className={`room-btn ${lampOn ? 'is-active' : ''}`}
            onClick={onToggleLamp}
            title="Toggle desk lamp illumination"
          >
            {lampOn ? '💡 Lamp: ON' : '○ Lamp: OFF'}
          </button>

          <button
            type="button"
            className={`room-btn ${musicOn ? 'is-active' : ''}`}
            onClick={toggleAmbientMusic}
            title="Toggle gentle ambient lo-fi chord"
          >
            {musicOn ? '♫ Audio: ON' : '♪ Audio: OFF'}
          </button>
        </div>
      </div>

      {/* Diegetic Room Viewport: Window + Desk */}
      <div className={`studio-room studio-room--${timeOfDay}`}>
        {/* Interactive Window */}
        <button
          type="button"
          className={`room-window room-window--${timeOfDay} weather--${weather}`}
          onClick={onCycleWeather}
          title="Click window to change weather & sky"
          aria-label={`Room window showing ${timeOfDay} and ${weather} weather. Click to cycle.`}
        >
          <span className="window-sky-glow" aria-hidden="true" />
          <span className="window-celestial" aria-hidden="true" />
          <span className="window-cloud window-cloud--1" aria-hidden="true" />
          <span className="window-cloud window-cloud--2" aria-hidden="true" />
          {timeOfDay === 'morning' && <span className="window-birds" aria-hidden="true">~v~  ~v~</span>}
          <span className="window-mullion-v" aria-hidden="true" />
          <span className="window-mullion-h" aria-hidden="true" />
          <span className="window-badge">
            {WEATHER_ORDER.includes(weather) ? weather.toUpperCase() : 'CLEAR'} · CLICK
          </span>
        </button>

        {/* Desk Surface with Interactive Objects */}
        <div className="studio-desk">
          {/* Interactive Minecraft-style Lamp */}
          <button
            type="button"
            className={`desk-lamp ${lampOn ? 'is-lit' : ''}`}
            onClick={onToggleLamp}
            title="Click lamp to toggle warm glow"
            aria-label="Desk lamp"
          >
            <span className="lamp-shade" />
            <span className="lamp-stem" />
            <span className="lamp-base" />
          </button>

          {/* Interactive Desktop Computer */}
          <button
            type="button"
            className={`desk-monitor ${terminalOpen ? 'is-active' : ''}`}
            onClick={onToggleTerminal}
            title="Click monitor to open/close interactive terminal"
            aria-label="Studio computer monitor"
          >
            <span className="monitor-screen">
              <span className="monitor-line">&gt; REALTEJ.OS</span>
              <span className="monitor-cursor">_</span>
            </span>
            <span className="monitor-stand" />
          </button>

          {/* Cursor-Reactive Plant */}
          <div
            ref={plantRef}
            className="desk-plant"
            onMouseMove={handlePlantMove}
            onMouseLeave={resetPlant}
            onClick={() => setSecretNote('🌿 A healthy studio plant boosts code clarity.')}
            title="Hover to rustle leaves · Click for a note"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSecretNote('🌿 A healthy studio plant boosts code clarity.')}
          >
            <span
              className="plant-leaves"
              style={{
                transform: `translate(${plantOffset.x}px, ${plantOffset.y}px) rotate(${
                  plantOffset.x * 1.4
                }deg)`,
              }}
            >
              ❦ ✿ ❦
            </span>
            <span className="plant-pot" />
          </div>

          {/* Desk Mug */}
          <button
            type="button"
            className="desk-mug"
            onMouseEnter={() => setMugSteam(true)}
            onMouseLeave={() => setMugSteam(false)}
            onClick={() => setSecretNote('☕ Warm masala chai refilled.')}
            title="Hover for steam · Click to refill"
            aria-label="Warm mug on desk"
          >
            {mugSteam && <span className="mug-steam" aria-hidden="true">~ ~</span>}
            <span className="mug-body" />
          </button>

          {/* Real-time Clock & Uptime */}
          <div className="desk-clock" aria-label="Studio real-time clock">
            <span className="desk-clock__time">{formatTime}</span>
            <span className="desk-clock__up">UP {formatUptime}</span>
          </div>
        </div>

        {secretNote && (
          <div className="studio-toast" role="status">
            <span>{secretNote}</span>
            <button
              type="button"
              className="studio-toast__close"
              onClick={() => setSecretNote(null)}
              aria-label="Dismiss note"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
