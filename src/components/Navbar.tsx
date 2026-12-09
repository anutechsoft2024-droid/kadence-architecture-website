import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoLight from '../assets/kadence-logo-light.png';
import logoDark from '../assets/kadence-logo-dark.png';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';
import './Navbar.css';

export type HeaderTheme = 'transparent' | 'charcoal' | 'white';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [headerTheme, setHeaderTheme] = useState<HeaderTheme>('transparent');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onSceneChange = (e: Event) => {
      const custom = e as CustomEvent<{ theme: HeaderTheme }>;
      if (custom.detail?.theme) {
        setHeaderTheme(custom.detail.theme);
      }
    };

    const updateMobileHeaderTheme = () => {
      if (window.innerWidth >= 1024) return;
      const scrollY = window.scrollY;
      const heroEl = document.getElementById('home');
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;

      if (scrollY < Math.max(100, heroHeight - 90)) {
        setHeaderTheme('transparent');
        return;
      }

      const probeY = 92;
      const themedSections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
      let matchedTheme: 'charcoal' | 'white' = 'white';
      themedSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const attr = section.dataset.headerTheme;
          if (attr === 'charcoal' || attr === 'white') {
            matchedTheme = attr;
          }
        }
      });
      setHeaderTheme(matchedTheme);
    };

    window.addEventListener('kadence:scene-change', onSceneChange);
    window.addEventListener('scroll', updateMobileHeaderTheme, { passive: true });
    window.addEventListener('resize', updateMobileHeaderTheme, { passive: true });
    return () => {
      window.removeEventListener('kadence:scene-change', onSceneChange);
      window.removeEventListener('scroll', updateMobileHeaderTheme);
      window.removeEventListener('resize', updateMobileHeaderTheme);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  const isDarkSurface = headerTheme === 'transparent' || headerTheme === 'charcoal';

  return (
    <>
      <header className={`navbar navbar--${headerTheme}`} role="banner">
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${STUDIO_INFO.brand} — Home`}
            onClick={(e) => handleLinkClick(e, '#home')}
          >
            <img
              src={logoLight}
              alt="Kadence Architecture & Interiors"
              width={786}
              height={236}
              className={`navbar__logo ${isDarkSurface ? 'is-visible' : 'is-hidden'}`}
            />
            <img
              src={logoDark}
              alt=""
              width={786}
              height={236}
              aria-hidden="true"
              className={`navbar__logo navbar__logo--overlay ${
                !isDarkSurface ? 'is-visible' : 'is-hidden'
              }`}
            />
          </a>

          <nav className="navbar__nav" aria-label="Primary Navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="navbar__link"
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`navbar__contact-btn ${
                isDarkSurface
                  ? 'navbar__contact-btn--light'
                  : 'navbar__contact-btn--dark'
              }`}
              onClick={(e) => handleLinkClick(e, '#contact')}
            >
              CONTACT
            </a>
          </nav>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer dark-section ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="container mobile-drawer__inner">
          <div className="mobile-drawer__top">
            <img
              src={logoLight}
              alt="Kadence Architecture & Interiors"
              width={786}
              height={236}
              className="mobile-drawer__logo"
            />
            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={26} strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Mobile Navigation">
            <ul className="mobile-drawer__links">
              {[...NAV_LINKS, { label: 'CONTACT', href: '#contact' }].map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mobile-drawer__link font-display"
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    <span className="mobile-drawer__index font-subtitle">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer__meta">
            <p>{STUDIO_INFO.location}</p>
            <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phoneDisplay}</a>
            <a href={STUDIO_INFO.emailHref}>{STUDIO_INFO.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}
