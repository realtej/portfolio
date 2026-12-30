import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main>
        <Home />
        <About />
        <Projects />
        <Stack />
        <Achievements />
        <Journey />
        <WorkLog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
