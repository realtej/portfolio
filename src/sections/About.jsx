import { DesktopWindow } from '../components/DesktopWindow';
import { SectionHeading } from '../components/SectionHeading';

const INTEREST_TAGS = [
  'FULL STACK',
  'ANDROID',
  'AI / ML',
  'COMPUTER VISION',
  'IOT',
  'WEARABLES',
];

const PROCESS_STEPS = [
  'IDEA',
  'ARCHITECTURE',
  'LEARN REQUIRED TECHNOLOGY',
  'BUILD',
  'DEBUG',
  'INTEGRATE',
  'IMPROVE',
];

export function About() {
  return (
    <section id="about" className="section" aria-label="About">
      <div className="container">
        <SectionHeading
          index="USER ARCHIVE"
          title="ABOUT.EXE"
          subtitle="Personal profile record - loaded from local disk."
        />

        <div className="about-retro-grid">
          <DesktopWindow title="ABOUT_ME.TXT" badge="•••" tilt="tilt-left">
            <div className="about-txt-body">
              <p>
                I&apos;m <strong>Sarthak Bhujbal</strong> (<code>@realtej</code>), an aspiring Full
                Stack Developer and Computer Engineering student at{' '}
                <strong>JSPM&apos;s Jayawantrao Sawant Polytechnic</strong> (2024–2027), based in
                Pune, India.
              </p>
              <p>
                I&apos;m currently learning and building across multiple areas of software
                engineering, including Java, Python, Kotlin, C/C++, web development, Spring Boot
                backends, Android, databases, machine learning, computer vision, and IoT systems.
              </p>
              <p>
                Rather than learning technologies in isolation, I prefer to understand how they
                work together. My projects often connect multiple layers — from hardware and
                sensors to APIs, backend services, databases, AI models, and mobile applications.
              </p>
              <p>
                Some of the systems I&apos;m actively building include <strong>CartVia</strong>, a
                smart IoT grocery trolley ecosystem combining Android, Spring Boot, MySQL, and
                connected hardware; and <strong>T.H.E.I.A</strong>, a Windows-first personal AI
                desktop assistant.
              </p>
              <p>
                I&apos;m still learning, experimenting, and improving every day. My goal isn&apos;t
                simply to collect technologies, but to become capable of taking an idea from concept
                and architecture through implementation, debugging, integration, and deployment.
              </p>
            </div>
          </DesktopWindow>

          <div className="about-side-stack">
            <DesktopWindow title="USER PROFILE" badge="•••" tilt="tilt-right">
              <div className="user-profile-body">
                <div className="user-profile-row">
                  <span className="user-profile-key">NAME:</span>
                  <span className="user-profile-val">SARTHAK BHUJBAL</span>
                </div>
                <div className="user-profile-row">
                  <span className="user-profile-key">ROLE:</span>
                  <span className="user-profile-val">ASPIRING DEVELOPER</span>
                </div>
                <div className="user-profile-row">
                  <span className="user-profile-key">MODE:</span>
                  <span className="user-profile-val">LEARNING</span>
                </div>
                <div className="user-profile-row">
                  <span className="user-profile-key">STATUS:</span>
                  <span className="user-profile-val">BUILDING</span>
                </div>

                <div className="user-profile-interests">
                  <span className="user-profile-key" style={{ display: 'block', marginBottom: '8px' }}>
                    INTERESTS:
                  </span>
                  <div className="interest-tags">
                    {INTEREST_TAGS.map((tag) => (
                      <span key={tag} className="interest-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </DesktopWindow>

            <div className="crt-status-box" aria-label="Profile Status">
              <div className="crt-status-box__bar">
                <span>STATUS</span>
                <span className="crt-status-dot" aria-hidden="true" />
              </div>
              <div className="crt-screen">
                <p className="crt-line">&gt; PROFILE LOADED</p>
                <p className="crt-line">&gt; MODE: LEARNING</p>
                <p className="crt-line">&gt; BUILDING SYSTEMS</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-process-row">
          <DesktopWindow title="BUILD_LOG.EXE" badge="•••" tilt="tilt-left">
            <div className="process-panel-wrap">
              <p className="process-heading">◆ MY PROCESS</p>
              <div className="process-flow-centered">
                {PROCESS_STEPS.map((step, idx) => (
                  <div key={step} className="process-flow__item-centered">
                    <span className="process-flow__step-text">{step}</span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <span className="process-flow__arrow" aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </DesktopWindow>

          <div className="about-notes-col">
            <div className="crt-quote-banner tilt-right">
              <p className="crt-quote-banner__text">
                “I LEARN TECHNOLOGIES BY BUILDING SYSTEMS WITH THEM.”
              </p>
            </div>

            <DesktopWindow title="NOTE.TXT" badge="•••" tilt="tilt-left">
              <div className="note-txt-body">
                <p>
                  I&apos;m not trying to collect technologies. I&apos;m learning how to use them
                  together to turn ideas into working systems.
                </p>
              </div>
            </DesktopWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
