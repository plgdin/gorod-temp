import React, { useEffect, useLayoutEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
import {
  Anchor,
  Users,
  Package,
  Ship,
  FileText,
  Droplets,
  Wrench,
  ChevronRight,
  ShieldCheck,
  Clock,
  Compass,
  FileCheck,
  HeartPulse,
  Building2,
  Radio,
  ShoppingBag,
  Trash2,
  FileSignature,
  Receipt,
  Gauge,
  Cpu,
  LifeBuoy,
  MapPin,
} from 'lucide-react';
import './BrochureFold.css';

gsap.registerPlugin(ScrollTrigger);

interface Capability {
  title: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  image: string;
  topPhraseLine1: string;
  topPhraseLine2: string;
  headline: string;
  description: string;
  capabilities: Capability[];
}

const SERVICES: ServiceItem[] = [
  {
    id: 'port-agency',
    number: '01',
    title: 'Port agency',
    category: 'PORT AGENCY',
    icon: Anchor,
    image: '/images/panel3-port-agency.webp',
    topPhraseLine1: 'EFFICIENCY',
    topPhraseLine2: 'IN EVERY CALL.',
    headline: 'Smooth port calls & local liaison.',
    description:
      'Coordinating all vessel calls, port formalities, and clearances. Providing reliable local liaison to support smooth and efficient port operations 24/7.',
    capabilities: [
      {
        title: 'Port clearance',
        desc: 'Customs, immigration, and port health clearances before and upon arrival.',
        icon: FileText,
      },
      {
        title: 'Authority liaison',
        desc: 'Direct liaison with Port Trusts, Harbour Masters, and pilots for fast approvals.',
        icon: ShieldCheck,
      },
      {
        title: '24/7 on-ground support',
        desc: 'Round-the-clock boarding attendance to supervise operations and emergency needs.',
        icon: Clock,
      },
      {
        title: 'Local expertise',
        desc: 'Actionable guidance on port bylaws, draft limits, and tidal navigation windows.',
        icon: Compass,
      },
    ],
  },
  {
    id: 'crew-welfare',
    number: '02',
    title: 'Crew & welfare',
    category: 'CREW & WELFARE',
    icon: Users,
    image: '/images/case-6.webp',
    topPhraseLine1: 'PEOPLE FIRST',
    topPhraseLine2: 'IN EVERY BERTH.',
    headline: 'Dedicated shore-side care for seafarers.',
    description:
      'Facilitating crew changes, transfers, and welfare requirements. Supporting seafarers with responsive coordination, accommodation, and essential services while in port.',
    capabilities: [
      {
        title: 'Crew transfers',
        desc: 'Safe transit connecting berths, launch points, transit hotels, and airports.',
        icon: Users,
      },
      {
        title: 'Visa & immigration',
        desc: 'Fast-track OK-to-Board approvals, transit visas, and shore pass processing.',
        icon: FileCheck,
      },
      {
        title: 'Medical assistance',
        desc: '24/7 emergency medical evacuations, doctor vessel visits, and hospital care.',
        icon: HeartPulse,
      },
      {
        title: 'Hotel & accommodation',
        desc: 'Comfortable crew accommodation and transit lounges for relief personnel.',
        icon: Building2,
      },
    ],
  },
  {
    id: 'vessel-support',
    number: '03',
    title: 'Vessel support',
    category: 'VESSEL SUPPORT',
    icon: Ship,
    image: '/images/case-4.webp',
    topPhraseLine1: 'EVERY DETAIL',
    topPhraseLine2: 'COVERED 24/7.',
    headline: 'Operational assistance & local arrangements.',
    description:
      'Coordinating the services vessels need while in port — from fresh provisions and spares logistics to launch services — keeping port calls running smoothly.',
    capabilities: [
      {
        title: 'Ship provisions',
        desc: 'High-standard galley stores, fresh provisions, and potable water.',
        icon: ShoppingBag,
      },
      {
        title: 'MARPOL disposal',
        desc: 'Compliant garbage, slops, and engine room sludge offloading.',
        icon: Trash2,
      },
      {
        title: 'Spares logistics',
        desc: 'Launch delivery, bonded warehousing, and customs clearance for parts.',
        icon: Package,
      },
      {
        title: 'Launch services',
        desc: 'Dependable offshore boat support for Class Surveyors, Bunker Surveyors, technicians, and crew 24/7.',
        icon: Anchor,
      },
    ],
  },
  {
    id: 'maritime-technology',
    number: '04',
    title: 'Maritime technology',
    category: 'MARITIME TECHNOLOGY',
    icon: Cpu,
    image: '/images/case-8.webp',
    topPhraseLine1: 'DIGITAL',
    topPhraseLine2: 'PORT PRECISION.',
    headline: 'Data-driven solutions & smarter workflows.',
    description:
      'Applying technology and data-driven solutions to maritime operations — improving visibility, coordination, and efficiency through smarter port call workflows.',
    capabilities: [
      {
        title: 'Digital port reporting',
        desc: 'Real-time vessel movement logs and milestone alerts for principals.',
        icon: Radio,
      },
      {
        title: 'Electronic filings',
        desc: 'Automated EDI customs manifests, e-clearances, and digital port docs.',
        icon: FileSignature,
      },
      {
        title: 'Smart PDA tracking',
        desc: 'Transparent digital disbursement accounting with live cost visibility.',
        icon: Receipt,
      },
      {
        title: 'Navigation & comms',
        desc: 'Shore coordination for bridge electronics, satellite comms, and diagnostics.',
        icon: Cpu,
      },
    ],
  },
  {
    id: 'bunkering',
    number: '05',
    title: 'Bunkering',
    category: 'BUNKERING',
    icon: Droplets,
    image: '/images/case-5.webp',
    topPhraseLine1: 'FUELING',
    topPhraseLine2: 'GLOBAL VOYAGES.',
    headline: 'Reliable supply coordination & planning.',
    description:
      'Facilitating marine fuel requirements through reliable supply coordination, supporting vessel bunkering with responsive service and operational planning.',
    capabilities: [
      {
        title: 'Barge coordination',
        desc: 'Coordinating bunker barge movements, berth windows, and offshore transfer schedules.',
        icon: Ship,
      },
      {
        title: 'Surveyor coordination',
        desc: 'Arranging independent bunker surveyors for quantity gauging and sampling attendance.',
        icon: Compass,
      },
      {
        title: 'Stem & supply liaison',
        desc: 'Direct alignment with local bunker suppliers to minimize waiting delays.',
        icon: Droplets,
      },
      {
        title: 'Lube oil delivery',
        desc: 'Bulk and drummed marine lubricants from certified brands.',
        icon: Gauge,
      },
    ],
  },
  {
    id: 'cargo-ops',
    number: '06',
    title: 'Cargo operations',
    category: 'CARGO OPERATIONS',
    icon: Package,
    image: '/images/case-1.webp',
    topPhraseLine1: 'PRECISION',
    topPhraseLine2: 'AT THE TERMINAL.',
    headline: 'Active coordination ship-to-shore.',
    description:
      'Coordinating cargo handling and port-side operations, supporting efficient movement, handling, and transfer of cargo through port facilities.',
    capabilities: [
      {
        title: 'Stevedoring liaison',
        desc: 'Continuous oversight of crane cycles, hatch operations, and stowage plans.',
        icon: Package,
      },
      {
        title: 'Terminal dispatch',
        desc: 'Real-time synchronization with berth planning teams and harbor masters.',
        icon: Building2,
      },
      {
        title: 'Cargo manifests',
        desc: 'Accurate customs filings, bill of lading releases, and draft surveys.',
        icon: FileText,
      },
      {
        title: 'Shift reporting',
        desc: 'Hourly operations logs and turnaround efficiency tracking.',
        icon: Radio,
      },
    ],
  },
  {
    id: 'technical-assistance',
    number: '07',
    title: 'Technical assistance',
    category: 'TECHNICAL ASSISTANCE',
    icon: Wrench,
    image: '/images/case-7.webp',
    topPhraseLine1: 'FAST REPAIR',
    topPhraseLine2: 'INTERVENTION.',
    headline: 'Vessel maintenance & operational readiness.',
    description:
      'Coordinating technical support, vessel maintenance, and repair requirements to ensure operational readiness — connecting vessels with the right expertise when needed.',
    capabilities: [
      {
        title: 'Diving surveys',
        desc: 'UWILD, propeller polishing, and underwater hull assessments.',
        icon: Wrench,
      },
      {
        title: 'Workshop repairs',
        desc: 'Motor rewinding, pump refurbishment, and precision lathe fabrication.',
        icon: Cpu,
      },
      {
        title: 'Class surveyor liaison',
        desc: "Arranging surveyor visits for Lloyd's, DNV, ABS, and BV.",
        icon: ShieldCheck,
      },
      {
        title: 'Emergency salvage',
        desc: 'Immediate standby towing and technical advisory during casualties.',
        icon: LifeBuoy,
      },
    ],
  },
  {
    id: 'documentation',
    number: '08',
    title: 'Documentation',
    category: 'DOCUMENTATION',
    icon: FileText,
    image: '/images/case-3.webp',
    topPhraseLine1: 'COMPLIANCE',
    topPhraseLine2: 'WITHOUT DELAY.',
    headline: 'Accurate clearances & regulatory formalities.',
    description:
      'Supporting vessel, cargo, and port documentation — including clearances, submissions, and regulatory formalities — with accuracy and timely coordination.',
    capabilities: [
      {
        title: 'Customs clearance',
        desc: 'Advance electronic manifest filings (EDI) and port clearances.',
        icon: FileSignature,
      },
      {
        title: 'Harbor filings',
        desc: 'Pilotage bookings, tug reservations, and harbor paperwork.',
        icon: FileCheck,
      },
      {
        title: 'Disbursements',
        desc: 'Transparent proforma disbursement accounting with zero hidden markup.',
        icon: Receipt,
      },
      {
        title: 'Regulatory advisory',
        desc: 'Real-time updates on tariffs, cabotage, and regional rules.',
        icon: ShieldCheck,
      },
    ],
  },
];



export default function BrochureFold() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<'about' | 'services' | 'details'>('services');
  const [step, setStep] = useState<0 | 2>(0);
  const [foldState] = useState<'idle' | 'folding-in' | 'folding-out'>('idle');
  const [fadeState, setFadeState] = useState<'visible' | 'fading-out' | 'fading-in'>('visible');
  const sectionRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const foldTimer1Ref = useRef<number | null>(null);
  const foldTimer2Ref = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const currentService = SERVICES[selectedIndex] || SERVICES[0];
  const CurrentIcon = currentService.icon;

  const openBrochure = () => {
    const stage = sectionRef.current?.querySelector<HTMLElement>('.fold-brochure');
    const left = sectionRef.current?.querySelector<HTMLElement>('.fold-brochure__panel--left');
    const right = sectionRef.current?.querySelector<HTMLElement>('.fold-brochure__panel--right');
    if (tlRef.current) {
      if (stage) stage.classList.add('is-scroll-scrubbed');
      if (left) left.style.transition = 'none';
      if (right) right.style.transition = 'none';
      tlRef.current.play();
      return;
    }
    setStep(2);
  };

  // Preload service images after idle so initial Hero LCP loads uncontested
  useEffect(() => {
    const preload = () => {
      SERVICES.forEach((s) => {
        const img = new Image();
        img.src = s.image;
      });
    };
    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof idleWin.requestIdleCallback === 'function') {
      const id = idleWin.requestIdleCallback(preload, { timeout: 2500 });
      return () => idleWin.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(preload, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // SCROLL-DRIVEN SCRUBBED UNFOLD (Desktop >= 1024px) & CLEAN RESPONSIVE FALLBACK
  useIsomorphicLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const stage = root.querySelector<HTMLElement>('.fold-brochure');
    const left = root.querySelector<HTMLElement>('.fold-brochure__panel--left');
    const right = root.querySelector<HTMLElement>('.fold-brochure__panel--right');
    const shadow = root.querySelector<HTMLElement>('.fold-brochure__shadow');
    const sheenLeft = root.querySelector<HTMLElement>('.fold-brochure__sheen--left');
    const sheenRight = root.querySelector<HTMLElement>('.fold-brochure__sheen--right');

    if (!stage || !left || !right) return;

    const mm = gsap.matchMedia();

    // DESKTOP: Auto Unfold on scroll (when brochure enters view) or click
    mm.add('(min-width: 1024px)', () => {
      stage.classList.add('is-scroll-scrubbed');

      // Clear transition during intro to prevent CSS lag/fighting
      left.style.transition = 'none';
      right.style.transition = 'none';

      const fit = () => 1;

      // Set initial 3D folded brochure state
      gsap.set(left, { rotateY: 180, transformOrigin: 'right center' });
      gsap.set(right, { rotateY: -180, transformOrigin: 'left center' });
      if (shadow) gsap.set(shadow, { scaleX: 0.35, opacity: 0.45 });
      if (sheenLeft) gsap.set(sheenLeft, { opacity: 0, xPercent: -100 });
      if (sheenRight) gsap.set(sheenRight, { opacity: 0, xPercent: -100 });

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          setStep(2);
          stage.classList.remove('is-scroll-scrubbed');
          left.style.transition = '';
          right.style.transition = '';
        },
        onReverseComplete: () => {
          setStep(0);
          stage.classList.remove('is-scroll-scrubbed');
          left.style.transition = '';
          right.style.transition = '';
        },
      });
      tlRef.current = tl;

      // 1. Stage scale up with dynamic viewport fit + contact shadow expansion
      tl.fromTo(
        stage,
        { scale: () => fit() * 0.94 },
        { scale: () => fit(), ease: 'power2.out', duration: 1.1 },
        0
      );
      if (shadow) {
        tl.to(shadow, { scaleX: 1, opacity: 0.82, ease: 'power2.out', duration: 1.1 }, 0);
      }

      // 2. Left panel (cover) unfolds to the left: 180deg -> 0deg
      tl.to(
        left,
        {
          rotateY: 0,
          ease: 'power2.inOut',
          duration: 0.95,
        },
        0.05
      );

      // Light sheen sweep across left panel face
      if (sheenLeft) {
        tl.fromTo(
          sheenLeft,
          { opacity: 0, xPercent: -100 },
          { opacity: 0.45, xPercent: 40, ease: 'power1.in', duration: 0.45 },
          0.05
        ).to(
          sheenLeft,
          { opacity: 0, xPercent: 120, ease: 'power1.out', duration: 0.45 },
          0.50
        );
      }

      // 3. Right panel (details) unfolds to the right: -180deg -> 0deg
      tl.to(
        right,
        {
          rotateY: 0,
          ease: 'power2.inOut',
          duration: 0.95,
        },
        0.35
      );

      // Light sheen sweep across right panel face
      if (sheenRight) {
        tl.fromTo(
          sheenRight,
          { opacity: 0, xPercent: -100 },
          { opacity: 0.45, xPercent: 40, ease: 'power1.in', duration: 0.45 },
          0.35
        ).to(
          sheenRight,
          { opacity: 0, xPercent: 120, ease: 'power1.out', duration: 0.45 },
          0.80
        );
      }

      const playUnfold = () => {
        stage.classList.add('is-scroll-scrubbed');
        left.style.transition = 'none';
        right.style.transition = 'none';
        tl.play();
      };

      const closeFold = () => {
        stage.classList.add('is-scroll-scrubbed');
        left.style.transition = 'none';
        right.style.transition = 'none';
        tl.reverse();
      };

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top 85%',
        end: 'bottom 10%',
        invalidateOnRefresh: true,
        onEnter: playUnfold,
        onLeave: closeFold,
        onEnterBack: playUnfold,
        onLeaveBack: closeFold,
      });

      let io: IntersectionObserver | null = null;
      if (typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver(
          (entries) => {
            if (
              entries.some((entry) => entry.isIntersecting) &&
              (tl.progress() === 0 || tl.reversed())
            ) {
              playUnfold();
            }
          },
          { threshold: 0.12 }
        );
        io.observe(stage);
      }

      let refreshTimer: number | null = null;
      const scheduleRefresh = () => {
        if (refreshTimer) window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      };

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);
      document.fonts?.ready?.then(scheduleRefresh);

      let ro: ResizeObserver | null = null;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(scheduleRefresh);
        ro.observe(document.body);
      }

      const rect = stage.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.85 && rect.bottom >= window.innerHeight * 0.1) {
        playUnfold();
      }

      return () => {
        if (refreshTimer) window.clearTimeout(refreshTimer);
        window.removeEventListener('load', handleLoad);
        io?.disconnect();
        ro?.disconnect();
        st.kill();
        tl.kill();
        if (tlRef.current === tl) {
          tlRef.current = null;
        }
      };
    });

    // MOBILE (< 1024px): Clean fallback without 3D transforms
    mm.add('(max-width: 1023px)', () => {
      tlRef.current = null;
      stage.classList.remove('is-scroll-scrubbed');
      left.style.transition = '';
      right.style.transition = '';
      gsap.set([stage, left, right], { clearProps: 'all' });
      if (shadow) gsap.set(shadow, { clearProps: 'all' });
      if (sheenLeft) gsap.set(sheenLeft, { clearProps: 'all' });
      if (sheenRight) gsap.set(sheenRight, { clearProps: 'all' });
    });

    return () => {
      if (foldTimer1Ref.current) clearTimeout(foldTimer1Ref.current);
      if (foldTimer2Ref.current) clearTimeout(foldTimer2Ref.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      mm.revert();
    };
  }, []);

  // Fade out panel 3 content, swap service data, then fade back in
  const handleServiceSelect = (idx: number) => {
    // If mobile: switch tab directly to details
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSelectedIndex(idx);
      setMobileTab('details');
      return;
    }

    if (idx === selectedIndex || fadeState !== 'visible') return;

    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    // 1. Fade out the right panel content
    setFadeState('fading-out');

    // 2. After fade-out completes (260ms), swap data and fade back in
    fadeTimerRef.current = window.setTimeout(() => {
      setSelectedIndex(idx);
      setFadeState('fading-in');

      // 3. Return to visible after fade-in completes
      fadeTimerRef.current = window.setTimeout(() => {
        setFadeState('visible');
      }, 300);
    }, 270);
  };

  return (
    <section
      id="services-brochure"
      ref={sectionRef}
      className="fold-brochure-section"
      aria-label="Interactive three-fold brochure"
    >
      {/* Mobile Tab Selector (< 1024px) */}
      <div className="fold-brochure__mobile-tabs" role="tablist" aria-label="Brochure sections">
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'about'}
          className={`mobile-tab-btn ${mobileTab === 'about' ? '--active' : ''}`}
          onClick={() => setMobileTab('about')}
        >
          01. Overview
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'services'}
          className={`mobile-tab-btn ${mobileTab === 'services' ? '--active' : ''}`}
          onClick={() => setMobileTab('services')}
        >
          02. Services
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'details'}
          className={`mobile-tab-btn ${mobileTab === 'details' ? '--active' : ''}`}
          onClick={() => setMobileTab('details')}
        >
          03. Details
        </button>
      </div>

      <div
        className={`fold-brochure fold-brochure--step-${step}`}
        data-mobile-tab={mobileTab}
        role="region"
        aria-label="Interactive brochure"
        onClick={() => {
          if (step === 0) openBrochure();
        }}
      >
        {/* Dynamic ground contact shadow */}
        <div className="fold-brochure__shadow" aria-hidden="true" />
        {/* =========================================================
            PANEL 1 (LEFT): BRAND & COVER PANEL
            - Hinge on right center
            - Closed: Folds inward over middle panel
            - Open: Swings out to the left
        ========================================================== */}
        <div
          className={`fold-brochure__panel fold-brochure__panel--left ${
            mobileTab === 'about' ? 'fold-brochure__panel--active-mobile' : ''
          }`}
          aria-hidden={false}
        >
          {/* Inside Face (when unfolded to the left): Our Company Content */}
          <div className="fold-brochure__face fold-brochure__face--left panel-content-inside">
            <div className="fold-brochure__sheen fold-brochure__sheen--left" aria-hidden="true" />
            <div className="inside-cover__eyebrow">
              <span className="inside-cover__eyebrow-text">OUR PROMISE</span>
              <span className="inside-cover__eyebrow-line" />
            </div>

            <div className="inside-cover__mission">
              <h3 className="inside-cover__headline">
                Your vessel's<br />
                <span className="inside-cover__headline-accent">trusted partner</span><br />
                on shore.
              </h3>
              <p className="inside-cover__desc">
                Gorod Marine delivers comprehensive port agency and vessel husbandry services, ensuring every port call is safe, compliant, and efficient.
              </p>
            </div>

            <div className="inside-cover__stats">
              <div className="inside-stat">
                <Compass size={24} strokeWidth={2} className="inside-stat__icon" />
                <div className="inside-stat__info">
                  <span className="inside-stat__value">360°</span>
                  <span className="inside-stat__label">Turnaround Care</span>
                </div>
              </div>
              <div className="inside-stat">
                <Receipt size={24} strokeWidth={2} className="inside-stat__icon" />
                <div className="inside-stat__info">
                  <span className="inside-stat__value">100%</span>
                  <span className="inside-stat__label">Transparent PDAs</span>
                </div>
              </div>
              <div className="inside-stat">
                <ShieldCheck size={24} strokeWidth={2} className="inside-stat__icon" />
                <div className="inside-stat__info">
                  <span className="inside-stat__value">ISO</span>
                  <span className="inside-stat__label">Quality Standards</span>
                </div>
              </div>
              <div className="inside-stat">
                <FileCheck size={24} strokeWidth={2} className="inside-stat__icon" />
                <div className="inside-stat__info">
                  <span className="inside-stat__value">EDI</span>
                  <span className="inside-stat__label">Digital Filings</span>
                </div>
              </div>
            </div>

            <div className="inside-cover__trust">
              <div className="inside-cover__trust-row">
                <div className="trust-badge">
                  <ShieldCheck size={14} strokeWidth={2.2} className="trust-badge__star" />
                  <span>ISPS Compliant</span>
                </div>
                <div className="trust-badge">
                  <Clock size={14} strokeWidth={2.2} className="trust-badge__star" />
                  <span>24/7 Operations</span>
                </div>
              </div>
              <div className="inside-cover__trust-row">
                <div className="trust-badge">
                  <MapPin size={14} strokeWidth={2.2} className="trust-badge__star" />
                  <span>Indian Ports Specialist</span>
                </div>
              </div>
            </div>

            <div className="inside-cover__quote-block">
              <blockquote className="inside-cover__quote">
                &ldquo;Simplifying operations. Delivering responsive service with speed and efficiency.&rdquo;
              </blockquote>
              <div className="inside-cover__hashtags">
                <span>#RepresentationAcrossSeas</span>
                <span>#SimplifyingOperations</span>
                <span>#VizhinjamPort</span>
                <span>#GorodMarine</span>
              </div>
            </div>

            <div className="inside-cover__footer">
              <span className="inside-cover__footer-desktop">SELECT A SERVICE IN THE NEXT PANEL →</span>
              <button
                type="button"
                className="mobile-next-services-btn"
                onClick={() => setMobileTab('services')}
              >
                Explore All Services →
              </button>
            </div>
          </div>

          {/* Cover Face: Brand Cover (Image 1) — Visible when folded closed! */}
          <div className="fold-brochure__face fold-brochure__face--back panel-content-cover">
            <div className="panel-cover__header">
              <a
                href="/"
                className="panel-cover__logo-wrap"
                aria-label="Gorod Marine Home"
                onClick={(e) => {
                  if (step === 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    openBrochure();
                  }
                }}
              >
                <img
                  src="/images/gorod-marine-teal.webp"
                  alt="Gorod Marine"
                  width={120}
                  height={58}
                  loading="lazy"
                  decoding="async"
                  className="panel-cover__logo-img"
                />
              </a>
              <div className="panel-cover__tag">
                <span className="panel-cover__tag-text">VESSEL AGENCY</span>
                <span className="panel-cover__tag-text">WITH PURPOSE.</span>
                <span className="panel-cover__tag-line" />
              </div>
            </div>

            <div className="panel-cover__center">
              <h2 className="panel-cover__headline">
                Trusted<br />
                support<br />
                in every port.
              </h2>
              <div className="panel-cover__subline">
                <span>PEOPLE &nbsp;/&nbsp; EXPERTISE &nbsp;/&nbsp; SOLUTIONS</span>
                <span>FOR A SMOOTHER TOMORROW.</span>
              </div>
            </div>

            <div className="panel-cover__bottom-tag">
              <span>GOROD MARINE SERVICES REGISTER</span>
              <span>24/7 PORT SHORE-SIDE ATTENDANCE</span>
            </div>
          </div>
        </div>

        {/* =========================================================
            PANEL 2 (MIDDLE): INTERACTIVE SERVICES SELECTOR
            - All 8 categories are fully functional interactive buttons!
        ========================================================== */}
        <div
          className={`fold-brochure__panel fold-brochure__panel--middle ${
            mobileTab === 'services' ? 'fold-brochure__panel--active-mobile' : ''
          }`}
          aria-hidden={false}
        >
          <div className="panel-content-selector">
            <div className="selector-header">
              <div className="selector-eyebrow">
                <span className="selector-eyebrow__text">OUR SERVICES</span>
                <span className="selector-eyebrow__line" />
              </div>
              <h3 className="selector-title">
                How can we<br />
                support your vessel?
              </h3>
            </div>

            {/* 8 INTERACTIVE SERVICE BUTTONS */}
            <div className="selector-list">
              {SERVICES.map((item, idx) => {
                const isActive = selectedIndex === idx;
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`selector-item ${isActive ? '--active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleServiceSelect(idx);
                    }}
                    aria-pressed={isActive}
                  >
                    <div className="selector-item__left">
                      <ItemIcon
                        size={25}
                        strokeWidth={2.1}
                        className="selector-item__icon"
                      />
                      <span className="selector-item__title">{item.title}</span>
                    </div>
                    <div className="selector-item__right">
                      <span className="selector-item__index">{item.number}</span>
                      <ChevronRight
                        size={19}
                        strokeWidth={2.2}
                        className="selector-item__arrow"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="selector-footer">
              <span className="selector-footer__text">DEPENDABLE SHORE-SIDE ATTENDANCE 24/7.</span>
              <span className="selector-footer__line" />
            </div>
          </div>
        </div>

        {/* =========================================================
            PANEL 3 (RIGHT): DYNAMIC SERVICE DETAILS
            - Hinge on left center
            - Folds closed onto panel 2 when switching services
        ========================================================== */}
        <div
          className={`fold-brochure__panel fold-brochure__panel--right${
            foldState !== 'idle' ? ` is-${foldState}` : ''
          } ${mobileTab === 'details' ? 'fold-brochure__panel--active-mobile' : ''}`}
          data-fade={fadeState}
          aria-hidden={false}
        >
          {/* FRONT FACE: Service Details (visible when flat/open) */}
          <div className="fold-brochure__face fold-brochure__face--right panel-content-details">
            <div className="fold-brochure__sheen fold-brochure__sheen--right" aria-hidden="true" />
            <div className="details-flip-wrapper">
              {/* Hero image with meta */}
              <div className="details-hero">
                <img
                  src={currentService.image}
                  alt={currentService.title}
                  className="details-hero__img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="details-hero__overlay" />
                <div className="details-hero__meta">
                  <div className="details-hero__meta-left">
                    <span className="details-hero__index">{currentService.number} / {String(SERVICES.length).padStart(2, '0')}</span>
                    <span className="details-hero__category">{currentService.category}</span>
                  </div>
                  <div className="details-hero__meta-right">
                    <span>{currentService.topPhraseLine1}</span>
                    <span>{currentService.topPhraseLine2}</span>
                  </div>
                </div>
              </div>

              {/* Details Body */}
              <div className="details-body">
                <button
                  type="button"
                  className="mobile-back-services-btn"
                  onClick={() => setMobileTab('services')}
                >
                  ← All Services
                </button>
                <div className="details-badge">
                  <CurrentIcon size={18} strokeWidth={2.2} className="details-badge__icon" />
                  <span className="details-badge__text">{currentService.category}</span>
                </div>

                <h3 className="details-headline">{currentService.headline}</h3>

                <p className="details-description">{currentService.description}</p>

                {/* 2x2 Capabilities Grid */}
                <div className="details-grid">
                  {currentService.capabilities.map((cap, i) => {
                    const CapIcon = cap.icon;
                    return (
                      <div key={i} className="capability-card">
                        <div className="capability-card__header">
                          <CapIcon size={17} strokeWidth={2.2} className="capability-card__icon" />
                          <span className="capability-card__title">{cap.title}</span>
                        </div>
                        <p className="capability-card__desc">{cap.desc}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Nominate CTA */}
                <a href="#inquiry-form" className="details-cta-btn">
                  <span>NOMINATE NOW</span>
                  <span className="details-cta-arrow">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* BACK FACE: Cover design (visible when panel folds closed onto Panel 2) */}
          <div className="fold-brochure__face fold-brochure__face--back-cover panel-content-cover" aria-hidden="true">
            <div className="panel-cover__header">
              <a href="/" className="panel-cover__logo-wrap" aria-label="Gorod Marine Home" tabIndex={-1}>
                <img
                  src="/images/gorod-marine-teal.webp"
                  alt="Gorod Marine"
                  width={120}
                  height={58}
                  loading="lazy"
                  decoding="async"
                  className="panel-cover__logo-img"
                />
              </a>
              <div className="panel-cover__tag">
                <span className="panel-cover__tag-text">VESSEL AGENCY</span>
                <span className="panel-cover__tag-text">WITH PURPOSE.</span>
                <span className="panel-cover__tag-line" />
              </div>
            </div>

            <div className="panel-cover__center">
              <h2 className="panel-cover__headline">
                Trusted<br />
                support<br />
                in every port.
              </h2>
              <div className="panel-cover__subline">
                <span>PEOPLE &nbsp;/&nbsp; EXPERTISE &nbsp;/&nbsp; SOLUTIONS</span>
                <span>FOR A SMOOTHER TOMORROW.</span>
              </div>
            </div>

            <div className="panel-cover__bottom-tag">
              <span>GOROD MARINE SERVICES REGISTER</span>
              <span>24/7 PORT SHORE-SIDE ATTENDANCE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
