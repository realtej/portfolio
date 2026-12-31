import { useEffect, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';

const ALPHABET_ROWS = [
  {
    lightsSrc: '/images/alphabet/lights-1.png',
    letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  },
  {
    lightsSrc: '/images/alphabet/lights-2.png',
    letters: ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q'],
  },
  {
    lightsSrc: '/images/alphabet/lights-3.png',
    letters: ['R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
  },
];

const BULB_COLORS = [
  '#ff4d4d',
  '#ffd166',
  '#4ade80',
  '#38bdf8',
  '#fb923c',
  '#f472b6',
  '#fde047',
  '#60a5fa',
  '#f87171',
];

const WORD_PRESETS = {
  REALTEJ: ['R', 'E', 'A', 'L', 'T', 'E', 'J'],
  TEJ: ['T', 'E', 'J'],
};

export function AlphabetWall() {
  const [targetWord, setTargetWord] = useState('REALTEJ');
  const [stepIndex, setStepIndex] = useState(-1);
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const [cycleKey, setCycleKey] = useState(0);

  const lettersToSpell = WORD_PRESETS[targetWord];

  useEffect(() => {
    let current = -1;

    const timer = setInterval(() => {
      current += 1;
      if (current < lettersToSpell.length) {
        setStepIndex(current);
      } else {
        setStepIndex(lettersToSpell.length);
        clearInterval(timer);
      }
    }, 520);

    return () => clearInterval(timer);
  }, [targetWord, cycleKey, lettersToSpell.length]);

  const handleSelectWord = (word) => {
    setTargetWord(word);
    setStepIndex(-1);
  };

  const handleReplay = () => {
    setStepIndex(-1);
    setCycleKey((k) => k + 1);
  };

  const activeLetter =
    stepIndex >= 0 && stepIndex < lettersToSpell.length ? lettersToSpell[stepIndex] : null;
  const spelledSoFar =
    stepIndex >= lettersToSpell.length
      ? targetWord
      : stepIndex >= 0
        ? lettersToSpell.slice(0, stepIndex + 1).join('')
        : '...';

  return (
    <section id="alphabet-wall" className="section" aria-label="Illuminated Alphabet Wall">
      <div className="container">
        <SectionHeading
          index="SIGNAL WALL"
          title="SIGNAL_WALL.EXE"
          subtitle="Vintage alphabet wall — watch the string lights spell out the signal or hover any letter."
        />

        <div className="alphabet-wall-frame">
          <div className="alphabet-wall__lamp-glow" aria-hidden="true" />

          <div className="alphabet-wall__controls">
            <div className="alphabet-wall__status">
              <span className="eyebrow">TRANSMISSION:</span>
              <span className="alphabet-wall__readout">{spelledSoFar}</span>
            </div>

            <div className="alphabet-wall__buttons">
              <button
                type="button"
                className={`filter-btn ${targetWord === 'REALTEJ' ? 'filter-btn--active' : ''}`}
                onClick={() => handleSelectWord('REALTEJ')}
              >
                Spell REALTEJ
              </button>
              <button
                type="button"
                className={`filter-btn ${targetWord === 'TEJ' ? 'filter-btn--active' : ''}`}
                onClick={() => handleSelectWord('TEJ')}
              >
                Spell TEJ
              </button>
              <button type="button" className="btn" onClick={handleReplay}>
                Replay Signal
              </button>
            </div>
          </div>

          <div className="alphabet-rows">
            {ALPHABET_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="alphabet-row">
                <img
                  src={row.lightsSrc}
                  alt=""
                  className="alphabet-row__lights-img"
                  aria-hidden="true"
                />

                <div className="alphabet-row__letters">
                  {row.letters.map((letter, colIdx) => {
                    const color = BULB_COLORS[(rowIdx * 9 + colIdx) % BULB_COLORS.length];
                    const isProgressiveLit = activeLetter === letter;
                    const isHovered = hoveredLetter === letter;
                    const isCompletedHighlight =
                      stepIndex >= lettersToSpell.length && lettersToSpell.includes(letter);
                    const isLit = isProgressiveLit || isHovered || isCompletedHighlight;

                    return (
                      <button
                        key={letter}
                        type="button"
                        className={`alphabet-cell ${isLit ? 'is-lit' : ''} ${
                          isProgressiveLit ? 'is-pulsing' : ''
                        }`}
                        style={{ '--bulb-color': color }}
                        onMouseEnter={() => setHoveredLetter(letter)}
                        onMouseLeave={() => setHoveredLetter(null)}
                        onFocus={() => setHoveredLetter(letter)}
                        onBlur={() => setHoveredLetter(null)}
                        aria-label={`Letter ${letter}`}
                      >
                        <span className="alphabet-bulb-glow" aria-hidden="true" />
                        <img
                          src={`/images/alphabet/letters/${letter}.png`}
                          alt={letter}
                          className="painted-letter-img"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
