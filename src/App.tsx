import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShippedAppsSection } from './components/ShippedAppsSection';
import { StoriesExperienceSection } from './components/StoriesExperienceSection';
import { SkillsContactFooter } from './components/SkillsContactFooter';

const SECTION_IDS = ['apps', 'stories', 'experience', 'skills', 'contact'];

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [activeSection, setActiveSection] = useState('apps');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashFading(true), 1150);
    const hideTimer = setTimeout(() => setShowSplash(false), 1550);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
      for (const id of [...SECTION_IDS].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('apps');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#F4F5F7]">
      {showSplash && <Preloader fading={splashFading} />}

      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <ShippedAppsSection />
        <StoriesExperienceSection />
        <SkillsContactFooter />
      </main>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#2A303D] bg-[#141821] text-[#F4F5F7] shadow-xl transition hover:border-[#3B82F6] hover:bg-[#1B202C]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default App;
