import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/globals.css';
import { smoothScrollTo } from './utils/smoothScroll';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { OceanBackground } from './components/OceanBackground';

const NavigationMenu = lazy(() =>
  import('./components/NavigationMenu').then((m) => ({ default: m.NavigationMenu }))
);
const AboutUs = lazy(() =>
  import('./sections/AboutUs').then((m) => ({ default: m.AboutUs }))
);
const Services = lazy(() =>
  import('./sections/Services').then((m) => ({ default: m.Services }))
);
const Footer = lazy(() =>
  import('./sections/Footer').then((m) => ({ default: m.Footer }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [isHeroReady, setIsHeroReady] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleHeroReady = useCallback(() => {
    setIsHeroReady(true);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      respectReducedMotion: false,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        const offset =
          href === '#inquiry-form' ? -100 : href === '#services-brochure' ? -96 : undefined;
        smoothScrollTo(href, offset !== undefined ? { offset } : undefined);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const warmTimer = globalThis.setTimeout(() => {
      void import('./sections/AboutUs');
      void import('./sections/Services');
      void import('./sections/Footer');
      void import('./components/NavigationMenu');
    }, 300);

    return () => {
      globalThis.clearTimeout(warmTimer);
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <OceanBackground />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        isLightSection={false}
        isReady={isHeroReady}
      />
      <Suspense fallback={null}>
        <NavigationMenu
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </Suspense>

      <main>
        <Hero onReady={handleHeroReady} />
        <Suspense fallback={<section id="about" style={{ minHeight: '80vh' }} />}>
          <AboutUs />
        </Suspense>
        <Suspense fallback={<section id="services" style={{ minHeight: '90vh' }} />}>
          <Services />
        </Suspense>
      </main>

      <Suspense fallback={<footer id="contact" style={{ minHeight: '60vh' }} />}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
