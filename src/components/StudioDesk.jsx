import { useEffect, useRef, useState } from 'react';
import { BalconyScene } from './BalconyScene';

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
  const [musicOn, setMusicOn] = useState(false);

  const audioCtxRef = useRef(null);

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

  const formatTime = clock.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formatUptime = `${String(Math.floor(uptimeSec / 60)).padStart(2, '0')}m ${String(
    uptimeSec % 60
  ).padStart(2, '0')}s`;

  return (
    <div className="studio-scene" aria-label="Interactive Balcony Studio">
      <div className="studio-controls-bar">
        <div className="time-timeline" role="group" aria-label="Environmental Time">
          {[
            { id: 'morning', label: '☀ Morning' },
            { id: 'afternoon', label: '⛅ Day' },
            { id: 'sunset', label: '🌇 Sunset' },
            { id: 'night', label: '☾ Night' },
          ].map((phase) => (
            <button
              key={phase.id}
              type="button"
              className={`timeline-pill ${timeOfDay === phase.id ? 'is-active' : ''}`}
              onClick={() => onChangeTime(phase.id)}
            >
              {phase.label}
            </button>
          ))}
        </div>

        <div className="room-switches">
          <button type="button" className="room-btn" onClick={onCycleWeather}>
            ☁ {weather.toUpperCase()}
          </button>
          <button
            type="button"
            className={`room-btn ${lampOn ? 'is-active' : ''}`}
            onClick={onToggleLamp}
          >
            {lampOn ? '💡 Lantern: ON' : '○ Lantern: OFF'}
          </button>
          <button
            type="button"
            className={`room-btn ${musicOn ? 'is-active' : ''}`}
            onClick={toggleAmbientMusic}
          >
            {musicOn ? '♫ Audio: ON' : '♪ Audio: OFF'}
          </button>
        </div>
      </div>

      <div className="studio-room">
        <BalconyScene timeOfDay={timeOfDay} weather={weather} lampOn={lampOn} />

        <div className="studio-desk">
          <button
            type="button"
            className={`desk-monitor ${terminalOpen ? 'is-active' : ''}`}
            onClick={onToggleTerminal}
          >
            <span className="monitor-screen">
              <span className="monitor-line">&gt; REALTEJ.OS</span>
              <span className="monitor-cursor">_</span>
            </span>
          </button>

          <div className="desk-clock" aria-label="Studio real-time clock">
            <span className="desk-clock__time">{formatTime}</span>
            <span className="desk-clock__up">UP {formatUptime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
