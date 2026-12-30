import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section id="about" className="section" aria-label="About">
      <div className="container">
        <SectionHeading
          index="02 // ABOUT"
          title="Systems thinking over collecting buzzwords"
          subtitle="Always curious. Always experimenting. Always building."
        />

        <div className="about-grid">
          <div className="about-prose">
            <p>
              Hey! I&apos;m <strong>Sarthak Bhujbal</strong> (<code>@realtej</code>), a Computer
              Engineering student at <strong>JSPM&apos;s Jayawantrao Sawant Polytechnic</strong>{' '}
              (2024–2027), based in Pune, India.
            </p>
            <p>
              I started with a simple habit of wondering, <em>&ldquo;What if I built that myself?&rdquo;</em>{' '}
              That curiosity pulls me across the stack—from writing backend APIs in Spring Boot and
              designing React interfaces to experimenting with local AI, automation, and connected
              IoT hardware.
            </p>
            <p>
              I don&apos;t want to just collect a checklist of technologies. I want to understand
              how technologies connect, how systems work together under the hood, and how a simple
              idea can grow into a reliable, meaningful product.
            </p>
            <p>
              I&apos;m still learning, breaking things, fixing them, and occasionally wondering why
              something worked before I touched it. Every project teaches me something real, and I
              believe the best way to understand a technology is to get your hands dirty and build
              something with it.
            </p>
          </div>

          <div className="about-aside">
            <div className="panel">
              <h3 className="panel__title">Engineering Principles</h3>
              <ul className="bullet-list">
                <li>Understand the system end-to-end before optimizing parts.</li>
                <li>Build real projects to test every new concept in practice.</li>
                <li>Keep architecture clean, modular, and honest about trade-offs.</li>
              </ul>
            </div>

            <div className="panel">
              <h3 className="panel__title">Beyond Code</h3>
              <ul className="bullet-list">
                <li>Photography, filmmaking, and visual storytelling.</li>
                <li>Movies, game development, and interactive 3D design.</li>
                <li>Exploring the intersection of engineering and creative craft.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
