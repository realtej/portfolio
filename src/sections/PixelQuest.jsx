import { DesktopWindow } from '../components/DesktopWindow';
import { SectionHeading } from '../components/SectionHeading';

const QUEST_OBJECTIVES = [
  { label: 'BUILD REAL SYSTEMS', done: true },
  { label: 'CONNECT EVERY LAYER', done: true },
  { label: 'KEEP SHIPPING CODE', done: true },
];

export function PixelQuest() {
  return (
    <section id="pixel-quest" className="section" aria-label="Developer Pixel Art Stage">
      <div className="container">
        <SectionHeading
          index="SIDE QUEST"
          title="QUEST_STAGE.EXE"
          subtitle="Always curious. Always experimenting. Always building."
        />

        <DesktopWindow title="DEV_QUEST.PNG" badge="CHAPTER 2024–2027" tilt="tilt-left">
          <div className="pixel-quest-layout">
            <div className="pixel-quest-art-wrap">
              <img
                src="/images/dev-quest-pixel.jpg"
                alt="16-bit pixel art developer studio scene for REALTEJ"
                className="pixel-quest-art"
                loading="lazy"
              />
            </div>

            <div className="pixel-quest-hud">
              <div className="pixel-quest-card">
                <p className="eyebrow" style={{ marginBottom: '10px' }}>
                  ACTIVE QUEST LOG
                </p>
                <ul className="quest-checklist">
                  {QUEST_OBJECTIVES.map((obj) => (
                    <li key={obj.label} className="quest-checklist__item">
                      <span className="quest-check" aria-hidden="true">✓</span>
                      <span>{obj.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="crt-screen">
                <p className="crt-line">&gt; DEV QUEST // REALTEJ.EXE</p>
                <p className="crt-line">&gt; &quot;NOT A COPY. AN ORIGINAL.&quot;</p>
                <p className="crt-line">&gt; NEXT STAGE: ALWAYS BUILDING...</p>
              </div>
            </div>
          </div>
        </DesktopWindow>
      </div>
    </section>
  );
}
