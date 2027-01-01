import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { LivingBackdrop } from './components/LivingBackdrop';
import { MarqueeBanner } from './components/MarqueeBanner';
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

const WEATHER_ORDER = ['clear', 'rain', 'snow', 'breeze'];

function getInitialTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'sunset';
  return 'night';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [timeOfDay, setTimeOfDay] = useState(getInitialTimeOfDay);
  const [weather, setWeather] = useState('clear');
  const [lampOn, setLampOn] = useState(() => {
    try {
      return localStorage.getItem('realtej-lamp') !== 'off';
    } catch {
      return true;
    }
  });
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('realtej-theme') || (getInitialTimeOfDay() === 'night' ? 'dark' : 'light');
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-time', timeOfDay);
    document.documentElement.setAttribute('data-lamp', lampOn ? 'on' : 'off');
    try {
      localStorage.setItem('realtej-theme', theme);
      localStorage.setItem('realtej-lamp', lampOn ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
  }, [theme, timeOfDay, lampOn]);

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
      { threshold: 0.06 }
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

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleChangeTime = (nextTime) => {
    setTimeOfDay(nextTime);
    setTheme(nextTime === 'night' || nextTime === 'sunset' ? 'dark' : 'light');
  };

  const handleCycleWeather = () => {
    setWeather((prev) => {
      const idx = WEATHER_ORDER.indexOf(prev);
      return WEATHER_ORDER[(idx + 1) % WEATHER_ORDER.length];
    });
  };

  return (
    <>
      <LivingBackdrop timeOfDay={timeOfDay} weather={weather} lampOn={lampOn} />
      <ScrollProgress />
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Home
          timeOfDay={timeOfDay}
          onChangeTime={handleChangeTime}
          weather={weather}
          onCycleWeather={handleCycleWeather}
          lampOn={lampOn}
          onToggleLamp={() => setLampOn((prev) => !prev)}
        />
        <MarqueeBanner />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Stack />
        <SectionDivider />
        <Achievements />
        <SectionDivider />
        <Journey />
        <SectionDivider />
        <WorkLog />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
