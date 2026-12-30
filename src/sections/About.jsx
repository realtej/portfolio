import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';

const SNIPPET_TABS = {
  philosophy: {
    fileName: 'philosophy.js',
    lines: [
      'export const mindset = {',
      '  approach: "systems-first",',
      '  habit: "What if I built that myself?",',
      '  principles: [',
      '    "Understand how layers connect end-to-end",',
      '    "Build real projects to test every concept",',
      '    "Break things, fix them, document why",',
      '  ],',
      '  motto: "Always curious. Always building.",',
      '};',
    ],
  },
  interests: {
    fileName: 'beyond-code.json',
    lines: [
      '{',
      '  "education": "JSPM Jayawantrao Sawant Polytechnic",',
      '  "program": "Diploma in Computer Engineering (2024–2027)",',
      '  "creative": [',
      '    "Photography & Filmmaking",',
      '    "Movies & Visual Storytelling",',
      '    "Game Development & 3D Design"',
      '  ],',
      '  "focus": "Intersection of engineering & creativity"',
      '}',
    ],
  },
};

export function About() {
  const [activeTab, setActiveTab] = useState('philosophy');
  const [copied, setCopied] = useState(false);
  const [catAwake, setCatAwake] = useState(false);

  const currentSnippet = SNIPPET_TABS[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="section section--beige" aria-label="About">
      <div className="container">
        <SectionHeading
          index="02 // ABOUT"
          title="Systems thinking over collecting buzzwords"
          subtitle="Always curious. Always experimenting. Always building."
        />

        <div className="about-editorial-grid">
          <div className="about-prose-col">
            <blockquote className="editorial-quote">
              “What if I built that myself?”
            </blockquote>

            <div className="about-prose">
              <p>
                Hey! I&apos;m <strong>Sarthak Bhujbal</strong> (<code>@realtej</code>), a Computer
                Engineering student at <strong>JSPM&apos;s Jayawantrao Sawant Polytechnic</strong>{' '}
                (2024–2027), based in Pune, India.
              </p>
              <p>
                That single question pulls me across the stack—from writing backend APIs in Spring
                Boot and designing React interfaces to experimenting with local AI, automation, and
                connected IoT hardware.
              </p>
              <p>
                I don&apos;t want to just collect a checklist of technologies. I want to understand
                how technologies connect, how systems work together under the hood, and how a simple
                idea can grow into a reliable, meaningful product.
              </p>
            </div>

            <div className="studio-collage">
              <div className="studio-collage__frame">
                <img
                  src="/images/cozy-bookshelf.png"
                  alt="Pixel art cozy bookshelf"
                  className="studio-collage__img"
                />
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-dark-muted)' }}>
                  studio.shelf // books &amp; notes
                </span>
              </div>

              <button
                type="button"
                className="studio-cat-btn"
                onClick={() => setCatAwake((prev) => !prev)}
                aria-label="Interact with the sleeping studio cat"
              >
                <img
                  src="/images/sleeping-cat.png"
                  alt="Sleeping pixel cat"
                  className="studio-cat-img"
                />
                <span className="studio-cat-bubble">
                  {catAwake ? 'Zzz... debugging in dreams.' : 'psst — click me'}
                </span>
              </button>
            </div>
          </div>

          <div className="code-window" aria-label="Developer Config Snippet">
            <div className="window-chrome">
              <div className="window-chrome__dots" aria-hidden="true">
                <span className="window-dot window-dot--red" />
                <span className="window-dot window-dot--amber" />
                <span className="window-dot window-dot--olive" />
              </div>

              <div className="window-tabs" role="tablist" aria-label="Snippet files">
                {Object.entries(SNIPPET_TABS).map(([key, tab]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === key}
                    className={`window-tab ${activeTab === key ? 'window-tab--active' : ''}`}
                    onClick={() => {
                      setActiveTab(key);
                      setCopied(false);
                    }}
                  >
                    {tab.fileName}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="window-copy-btn"
                onClick={handleCopy}
                aria-label="Copy snippet"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="code-window__body">
              {currentSnippet.lines.map((line, index) => (
                <div key={index} className="code-line">
                  <span className="code-line__num">{index + 1}</span>
                  <code className="code-line__text">{line}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
