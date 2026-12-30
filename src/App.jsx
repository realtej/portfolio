import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SectionDivider } from './components/SectionDivider';
import { About } from './sections/About';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { Home } from './sections/Home';
import { Journey } from './sections/Journey';
import { Projects } from './sections/Projects';
import { Stack } from './sections/Stack';
import { WorkLog } from './sections/WorkLog';

const SECTION_IDS = [
  'home',
  'about',
  'projects',
  'stack',
  'achievements',
  'journey',
  'worklog',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        navObserver.observe(el);
        revealObserver.observe(el);
      }
    });

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar activeSection={activeSection} />
      <main>
        <Home />
        <SectionDivider marker="0x02 // ABOUT" />
        <About />
        <SectionDivider marker="0x03 // PROJECTS" />
        <Projects />
        <SectionDivider marker="0x04 // STACK" />
        <Stack />
        <SectionDivider marker="0x05 // ACHIEVEMENTS" />
        <Achievements />
        <SectionDivider marker="0x06 // JOURNEY" />
        <Journey />
        <SectionDivider marker="0x07 // WORKLOG" />
        <WorkLog />
        <SectionDivider marker="0x08 // CONTACT" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
