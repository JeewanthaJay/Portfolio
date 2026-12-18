import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Artworks from './components/Artworks';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ArtworkModal, ProjectModal } from './components/Modals';
import { ArrowUp } from './components/Icons';
import { scrollToId, useTheme } from './hooks';
import { artworks } from './data';

const Portfolio = () => {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [artIndex, setArtIndex] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // All in-page links (navbar, mobile menu, hero CTA) use one reliable scroll path.
  useEffect(() => {
    const onLinkClick = (event) => {
      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor) return;

      const id = anchor.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;

      event.preventDefault();
      // Wait for overlays to release the body scroll lock, then scroll.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
    };

    document.addEventListener('click', onLinkClick);
    return () => document.removeEventListener('click', onLinkClick);
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const closeArtwork = useCallback(() => setArtIndex(null), []);
  const nextArtwork = useCallback(
    () => setArtIndex((current) => (current + 1) % artworks.length),
    [],
  );
  const prevArtwork = useCallback(
    () => setArtIndex((current) => (current - 1 + artworks.length) % artworks.length),
    [],
  );
  const goToArtwork = useCallback((index) => setArtIndex(index), []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-main">
      <div className="aurora-layer pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <span className="aurora aurora-a absolute" />
        <span className="aurora aurora-b absolute" />
        <span className="aurora aurora-c absolute" />
      </div>
      <div className="noise-layer pointer-events-none fixed inset-0 z-[90]" />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects onSelect={setSelectedProject} />
        <Artworks onSelect={setArtIndex} />
        <Contact />
      </main>

      <Footer />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-[100] grid h-12 w-12 place-items-center rounded-full border border-bat/40 bg-panel/90 text-bat shadow-lg backdrop-blur transition-all duration-300 hover:bg-bat hover:text-on-accent ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}
      {artIndex !== null && (
        <ArtworkModal
          index={artIndex}
          onClose={closeArtwork}
          onPrev={prevArtwork}
          onNext={nextArtwork}
          onSelect={goToArtwork}
        />
      )}
    </div>
  );
};

export default Portfolio;
