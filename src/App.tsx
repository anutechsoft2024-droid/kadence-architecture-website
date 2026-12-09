import { useCallback, useEffect, useState } from 'react';
import { PageLoader } from './components/PageLoader';
import { Navbar, type HeaderTheme } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Philosophy } from './components/Philosophy';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { InspirationGallery } from './components/InspirationGallery';
import { Approach } from './components/Approach';
import { Founder } from './components/Founder';
import { FAQ } from './components/FAQ';
import { CallToAction } from './components/CallToAction';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useArchitecturalScroll, SCENE_TARGETS } from './hooks/useArchitecturalScroll';

export function App() {
  const [revealStarted, setRevealStarted] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeTheme, setActiveTheme] = useState<HeaderTheme>('transparent');

  const handleRevealStart = useCallback(() => {
    setRevealStarted(true);
  }, []);

  const { scrollToTarget } = useArchitecturalScroll(revealStarted);

  useEffect(() => {
    const onSceneChange = (e: Event) => {
      const custom = e as CustomEvent<{ index: number; theme: HeaderTheme }>;
      if (typeof custom.detail?.index === 'number') {
        setActiveSceneIndex(custom.detail.index);
      }
      if (custom.detail?.theme) {
        setActiveTheme(custom.detail.theme);
      }
    };
    window.addEventListener('kadence:scene-change', onSceneChange);
    return () => window.removeEventListener('kadence:scene-change', onSceneChange);
  }, []);

  const isDarkRail = activeTheme === 'transparent' || activeTheme === 'charcoal';

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <PageLoader onRevealStart={handleRevealStart} />
      <Navbar onNavigate={scrollToTarget} />

      <aside
        className={`scene-rail ${isDarkRail ? 'scene-rail--dark' : ''}`}
        aria-label="Presentation progress"
      >
        <span className="scene-rail__counter" aria-hidden="true">
          {String(activeSceneIndex + 1).padStart(2, '0')} /{' '}
          {String(SCENE_TARGETS.length).padStart(2, '0')}
        </span>
        {SCENE_TARGETS.map((scene, idx) => (
          <button
            key={scene.id}
            type="button"
            className={`scene-rail__dot ${activeSceneIndex === idx ? 'is-active' : ''}`}
            aria-label={`Jump to ${scene.label}`}
            onClick={() => scrollToTarget(`#${scene.id}`)}
          >
            <span />
          </button>
        ))}
      </aside>

      <main id="main-content" className="parallax-stage js-parallax-stage">
        <Hero onNavigate={scrollToTarget} />
        <Introduction />
        <Philosophy />
        <Projects onNavigate={scrollToTarget} />
        <Services onNavigate={scrollToTarget} />
        <InspirationGallery onNavigate={scrollToTarget} />
        <Approach />
        <Founder />
        <FAQ />
        <CallToAction onNavigate={scrollToTarget} />
        <Contact />
        <Footer onNavigate={scrollToTarget} />
      </main>
    </>
  );
}

export default App;
