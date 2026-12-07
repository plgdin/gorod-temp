import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from '../components/Preloader';

gsap.registerPlugin(ScrollTrigger);

export interface VesselItem {
  id: string;
  name: string;
  word: string;
  imageSrc: string;
  alt: string;
}

export const VESSELS: VesselItem[] = [
  {
    id: 'carrier',
    name: 'Carrier',
    word: 'CARRIERS',
    imageSrc: '/images/Gorod.webp',
    alt: 'Gorod Container Carrier Vessel',
  },
  {
    id: 'bulker',
    name: 'Bulker',
    word: 'BULKERS',
    imageSrc: '/images/Gorod_bulker.webp',
    alt: 'Gorod Bulk Carrier Vessel',
  },
  {
    id: 'tanker',
    name: 'Tanker',
    word: 'TANKERS',
    imageSrc: '/images/Gorod_tanker.webp',
    alt: 'Gorod Oil Tanker Vessel',
  },
  {
    id: 'cruise',
    name: 'Cruise',
    word: 'CRUISES',
    imageSrc: '/images/Gorod_cruise.webp',
    alt: 'Gorod Cruise Ship Vessel',
  },
];

export interface HeroProps {
  onReady?: () => void;
  onVesselChange?: (vessel: VesselItem) => void;
}

export const Hero: React.FC<HeroProps> = ({ onReady, onVesselChange }) => {
  const mainScreenRef = useRef<HTMLElement>(null);
  const vesselRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordRepresentingRef = useRef<HTMLDivElement>(null);
  const wordAcrossRef = useRef<HTMLDivElement>(null);
  const wordSeasRef = useRef<HTMLDivElement>(null);

  const loopTlRef = useRef<gsap.core.Timeline | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const onVesselChangeRef = useRef(onVesselChange);
  onVesselChangeRef.current = onVesselChange;

  useEffect(() => {
    onVesselChangeRef.current?.(VESSELS[0]);
  }, []);

  useEffect(() => {
    const mainScreen = mainScreenRef.current;
    if (!mainScreen) return;

    const vessels = Array.from(mainScreen.querySelectorAll<HTMLDivElement>('.ships__vessel'));
    const words = Array.from(mainScreen.querySelectorAll<HTMLSpanElement>('.main-screen__flipper-word'));
    const wordRepresenting = wordRepresentingRef.current;
    const wordAcross = wordAcrossRef.current;
    const wordSeas = wordSeasRef.current;

    if (
      vessels.length !== VESSELS.length ||
      words.length !== VESSELS.length ||
      !wordRepresenting ||
      !wordAcross ||
      !wordSeas
    )
      return;

    let isCancelled = false;
    let cleanupListeners: (() => void) | null = null;
    let readyTimer: number | null = null;

    // Eagerly kick off preloading for all hero vessels on mount/refresh
    VESSELS.forEach((v) => {
      const preloadImg = new Image();
      preloadImg.src = v.imageSrc;
    });

    const ctx = gsap.context(() => {
      // Ensure header is visible
      const headerEl = document.getElementById('header');
      if (headerEl) {
        gsap.set(headerEl, {
          opacity: 1,
          visibility: 'visible',
        });
      }

      const getExitDistance = () => Math.max(window.innerWidth * 1.25, 1400);

      // Initial state: Carrier starts off-screen to the left, others wait off-screen to the left
      vessels.forEach((vessel) => {
        gsap.set(vessel, {
          opacity: 1,
          x: () => -getExitDistance(),
        });
      });

      // Word reveal initial states
      gsap.set(wordRepresenting, {
        opacity: 0,
        y: -28,
      });

      gsap.set([words[0], wordAcross, wordSeas], {
        opacity: 0,
        y: 28,
      });

      gsap.set(['.main-screen__sub-row', '.main-screen__bottom-bar'], {
        opacity: 0,
        y: 20,
      });

      // Words 1..N start hidden and flipped out
      words.slice(1).forEach((word) => {
        gsap.set(word, {
          opacity: 0,
          rotateX: -90,
          y: 15,
        });
      });

      // Preloader active in center
      gsap.set('.main-screen__preloader', {
        opacity: 1,
        scale: 1,
      });

      // Continuous loop cycling seamlessly through all vessels.
      // Each transition gets its own timeline so no cached start values leak
      // across loop iterations (which previously caused a ship to streak across).
      const startVesselLoop = () => {
        loopTlRef.current?.kill();

        const playCycle = (i: number) => {
          const currentVessel = vessels[i];
          const currentWord = words[i];
          const nextIdx = (i + 1) % VESSELS.length;
          const nextVessel = vessels[nextIdx];
          const nextWord = words[nextIdx];
          // Give each ship a slower, more deliberate passage across the hero.
          const exitDuration = 2.4;
          const nextEntryDuration = 2.4;
          const nextEntryStart = 1.5;

          // Re-establish a known position for every vessel at the start of a
          // cycle. This prevents a previously animated vessel from retaining
          // a stale transform and appearing to be the one that flies away.
          vessels.forEach((vessel, vesselIdx) => {
            gsap.set(vessel, {
              x: vesselIdx === i ? 0 : -getExitDistance(),
            });
          });

          const loopTl = gsap.timeline({
            onComplete: () => playCycle(nextIdx),
          });
          loopTlRef.current = loopTl;

          // 1. Current word flips up and out snappily
          loopTl.to(
            currentWord,
            {
              rotateX: 90,
              y: -15,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.in',
            },
            0
          );

          // 2. Current vessel sails forward off to the RIGHT, always from center
          loopTl.to(
            currentVessel,
            {
              x: () => getExitDistance(),
              duration: exitDuration,
              ease: 'power2.in',
            },
            0
          );

          // 3. Next word flips in smoothly from below
          loopTl.fromTo(
            nextWord,
            {
              rotateX: -90,
              y: 15,
              opacity: 0,
            },
            {
              rotateX: 0,
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'back.out(1.3)',
            },
            0.2
          );

          loopTl.call(
            () => {
              setActiveIdx(nextIdx);
              onVesselChangeRef.current?.(VESSELS[nextIdx]);
            },
            [],
            0.25
          );

          // 4. Reset current word for next round once flipped out
          loopTl.set(
            currentWord,
            {
              rotateX: -90,
              y: 15,
              opacity: 0,
            },
            0.8
          );

          // 5. Park the departed vessel back off-screen to the left
          loopTl.set(
            currentVessel,
            {
              x: () => -getExitDistance(),
            },
            exitDuration
          );

          // 6. Bring the next vessel in as the current one approaches the edge,
          // keeping the ocean occupied through the handoff.
          loopTl.fromTo(
            nextVessel,
            {
              x: () => -getExitDistance(),
            },
            {
              x: 0,
              duration: nextEntryDuration,
              ease: 'power2.out',
              immediateRender: false,
            },
            nextEntryStart
          );

          // Keep each ship in the center long enough to register before the
          // next transition starts.
          loopTl.to({}, { duration: 3.5 });
        };

        playCycle(0);
      };

      // Entrance sequence (starts once first vessel image is loaded & decoded)
      const entranceTl = gsap.timeline({
        paused: true,
        onComplete: () => {
          onReadyRef.current?.();
          startVesselLoop();
        },
      });

      entranceTl
        // 1. Compass rotates
        .to(
          '.main-screen__preloader-center',
          {
            rotateZ: 45,
            scale: 1.05,
            duration: 1.2,
            ease: 'sine.inOut',
          },
          0
        )
        // 2. Preloader fades out as ship approaches
        .to(
          '.main-screen__preloader',
          {
            opacity: 0,
            scale: 0.85,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => setIsPreloaderDone(true),
          },
          0.8
        )
        // 3. First vessel (Carrier) smoothly sails in from left into center (moving right, forward)
        .fromTo(
          vessels[0],
          {
            x: () => -getExitDistance(),
            opacity: 1,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1.5,
            ease: 'power3.out',
            immediateRender: false,
          },
          0.1
        )
        // 4. Hero titles emerge to frame the vessel
        .to(
          [wordRepresenting, words[0], wordAcross, wordSeas],
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'power2.out',
          },
          0.45
        )
        .to(
          ['.main-screen__sub-row', '.main-screen__bottom-bar'],
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          0.65
        )
        // 5. Initial Carrier rests in center for 3.0s before departure loop begins
        .to({}, { duration: 3.0 });

      // Pause Hero carousel when scrolled out of view, resume when back in view
      ScrollTrigger.create({
        trigger: mainScreen,
        start: 'top top',
        end: 'bottom top',
        onLeave: () => loopTlRef.current?.pause(),
        onEnterBack: () => {
          if (entranceTl.progress() < 1) {
            entranceTl.progress(1);
          }
          loopTlRef.current?.play();
        },
      });

      // Fast-forward on quick scroll/touch
      const handleUserScroll = () => {
        if (entranceTl.progress() < 1) {
          entranceTl.progress(1);
        }
      };
      window.addEventListener('wheel', handleUserScroll, { passive: true, once: true });
      window.addEventListener('touchstart', handleUserScroll, { passive: true, once: true });
      cleanupListeners = () => {
        window.removeEventListener('wheel', handleUserScroll);
        window.removeEventListener('touchstart', handleUserScroll);
      };

      const startEntrance = () => {
        if (!isCancelled && entranceTl.paused() && entranceTl.progress() === 0) {
          entranceTl.play();
        }
      };

      const firstImg = vessels[0].querySelector('img');
      if (firstImg) {
        const onImgReady = () => {
          if (typeof firstImg.decode === 'function') {
            firstImg.decode().catch(() => undefined).finally(startEntrance);
          } else {
            startEntrance();
          }
        };

        if (firstImg.complete && firstImg.naturalWidth > 0) {
          onImgReady();
        } else {
          firstImg.addEventListener('load', onImgReady, { once: true });
          firstImg.addEventListener('error', startEntrance, { once: true });
          readyTimer = window.setTimeout(startEntrance, 1200);
        }
      } else {
        startEntrance();
      }
    }, mainScreen);

    return () => {
      isCancelled = true;
      if (readyTimer) window.clearTimeout(readyTimer);
      cleanupListeners?.();
      loopTlRef.current?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="main-screen"
      ref={mainScreenRef}
      className="main-screen"
      style={{
        background: 'transparent',
      }}
    >
      {/* Central Navigation Marker & Plotting Dots */}
      <Preloader isDone={isPreloaderDone} />

      <h1 className="sr-only">
        Gorod Marine — Representing Carriers, Bulkers, Tankers, and Cruises Across Seas
      </h1>

      {/* Main Oversized Typography Framing the Center */}
      <div className="main-screen__main">
        <div className="main-screen__row --top">
          <div className="main-screen__main-title translation-block --line-0">
            <div
              ref={wordRepresentingRef}
              className="main-screen__main-title-text"
            >
              Representing
            </div>
          </div>
        </div>

        <div className="main-screen__row --bottom">
          <div className="main-screen__main-title translation-block --line-1">
            <div className="main-screen__flipper">
              <span className="main-screen__flipper-spacer" aria-hidden="true">
                CARRIERS
              </span>
              {VESSELS.map((vessel, idx) => (
                <span
                  key={vessel.id}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className={`main-screen__main-title-text main-screen__flipper-word --${vessel.id}`}
                >
                  {vessel.word}
                </span>
              ))}
            </div>
          </div>

          <div className="main-screen__main-title translation-block --line-2">
            <div className="main-screen__main-title-text">
              <span ref={wordAcrossRef} style={{ display: 'inline-block' }}>Across</span>{' '}
              <span ref={wordSeasRef} style={{ display: 'inline-block' }}>Seas</span>
            </div>
          </div>
        </div>

        {/* Sub-row: Maritime agency text on left, Explore button on right */}
        <div className="main-screen__sub-row">
          <div className="main-screen__subtitle">
            Maritime agency and operational support<br />
            for vessel owners and operators worldwide.
          </div>

          <a href="#services" className="main-screen__explore" aria-label="Explore our services">
            <div className="main-screen__explore-circle">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </div>
            <div className="main-screen__explore-text">
              <span>EXPLORE</span>
              <span>OUR SERVICES</span>
            </div>
          </a>
        </div>
      </div>

      {/* Primary Visual: Multi-Vessel Presentation (Carrier, Bulker, Tanker, Cruise) */}
      <div className="ships">
        <div className="ships__glow" />
        {VESSELS.map((vessel, idx) => (
          <div
            key={vessel.id}
            ref={(el) => {
              vesselRefs.current[idx] = el;
            }}
            className={`ships__vessel --${vessel.id}`}
            aria-hidden={idx !== activeIdx}
          >
            <img
              src={vessel.imageSrc}
              alt={vessel.alt}
              className="ships__tanker"
              loading="eager"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding={idx === 0 ? 'sync' : 'async'}
            />
          </div>
        ))}
      </div>

      {/* Bottom Timeline & Pagination Bar */}
      <div className="main-screen__bottom-bar">
        <div className="main-screen__dots">
          {VESSELS.map((_, idx) => (
            <span
              key={idx}
              className={`main-screen__dot ${activeIdx === idx ? '--active' : ''}`}
            />
          ))}
        </div>
        <div className="main-screen__line" />
        <div className="main-screen__numbers">
          {VESSELS.map((_, idx) => (
            <span
              key={idx}
              className={`main-screen__num ${activeIdx === idx ? '--active' : ''}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
