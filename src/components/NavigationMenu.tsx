import React, { useEffect } from 'react';

interface MenuItem {
  num: string;
  label: string;
  align: 'left' | 'right';
  preview: string;
  href: string;
}

const menuItems: MenuItem[] = [
  { num: '01', label: 'HOME PAGE', align: 'right', preview: '/images/menu-home.webp', href: '#main-screen' },
  { num: '02', label: 'ABOUT US', align: 'left', preview: '/images/menu-about.webp', href: '#about' },
  { num: '03', label: 'OUR SERVICES', align: 'right', preview: '/images/menu-cases.webp', href: '#services' },
  { num: '04', label: 'CONTACT US', align: 'left', preview: '/images/menu-contact.webp', href: '#contact' },
];

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    onClose();

    const targetId = href.replace(/^#/, '');
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    window.setTimeout(() => {
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (target: HTMLElement | number, options?: Record<string, unknown>) => void };
        }
      ).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(targetId === 'main-screen' ? 0 : targetEl, {
          offset: -70,
          duration: 1.2,
        });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <div className={`nav-overlay ${isOpen ? '--open' : ''}`} aria-hidden={!isOpen}>
      <ul className="nav-overlay__list">
        {menuItems.map((item) => (
          <li
            key={item.num}
            className={`nav-overlay__item ${item.align === 'right' ? '--right' : '--left'}`}
          >
            {item.align === 'left' && <span className="nav-overlay__num">{item.num}</span>}
            <a
              href={item.href}
              className="nav-overlay__link"
              tabIndex={isOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
              <div className="nav-overlay__preview">
                <img src={item.preview} alt={item.label} />
              </div>
            </a>
            {item.align === 'right' && <span className="nav-overlay__num">{item.num}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};
