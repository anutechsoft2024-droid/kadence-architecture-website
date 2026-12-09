import { ArrowUp } from 'lucide-react';
import logoLight from '../assets/kadence-logo-light.png';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';
import './Footer.css';

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_SERVICES = [
  { label: 'Architecture', href: '#service-0' },
  { label: 'Interior Design', href: '#service-1' },
  { label: 'Residential Interiors', href: '#service-1' },
  { label: 'Commercial Interiors', href: '#service-1' },
  { label: 'Turnkey Solutions', href: '#service-2' },
] as const;

const FOOTER_NAV = [
  ...NAV_LINKS,
  { label: 'CONTACT', href: '#contact' },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      id="footer"
      className="footer dark-section scene-3d scene-slide scene-slide--footer"
      data-scene="11"
      data-header-theme="charcoal"
    >
      <div className="container footer__inner layer-3d">
        <div className="footer__top js-footer-reveal">
          <div className="footer__brand-col">
            <a
              href="#home"
              className="footer__brand-link"
              aria-label={`${STUDIO_INFO.brand} — Back to top`}
              onClick={(e) => handleLink(e, '#home')}
            >
              <img
                src={logoLight}
                alt="Kadence Architecture & Interiors"
                width={786}
                height={236}
                className="footer__logo"
              />
            </a>
            <p className="footer__descriptor font-subtitle">Architecture &amp; Interiors</p>
            <p className="footer__tagline">
              Architects and interior designers in Hyderabad crafting contemporary residential
              architecture, thoughtful home interiors, and turnkey spaces.
            </p>
            <p className="footer__location font-subtitle">{STUDIO_INFO.shortLocation}</p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading font-subtitle">NAVIGATION</h3>
            <ul className="footer__list">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={(e) => handleLink(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading font-subtitle">SERVICES</h3>
            <ul className="footer__list">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <a href={service.href} onClick={(e) => handleLink(e, service.href)}>
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading font-subtitle">CONNECT</h3>
            <ul className="footer__list">
              <li>
                <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phoneDisplay}</a>
              </li>
              <li>
                <a href={STUDIO_INFO.emailHref}>{STUDIO_INFO.email}</a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram {STUDIO_INFO.instagramHandle}
                </a>
              </li>
            </ul>

            <div className="footer__socials" aria-label="Social media channels">
              {/* Instagram — active official channel */}
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn footer__social-btn--active"
                aria-label="Follow Kadence Architecture & Interiors on Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* Facebook — muted non-clickable until active */}
              <span
                className="footer__social-btn footer__social-btn--muted"
                aria-disabled="true"
                aria-label="Facebook profile unavailable"
                title="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.6V4.2c-.3 0-1.3-.2-2.4-.2-2.4 0-4 1.4-4 4.2v2.3H8.7v3h2.6V21h3.2z" />
                </svg>
              </span>

              {/* LinkedIn — muted non-clickable until active */}
              <span
                className="footer__social-btn footer__social-btn--muted"
                aria-disabled="true"
                aria-label="LinkedIn profile unavailable"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M16 8a5 5 0 0 1 5 5v7h-3.5v-6.5a1.8 1.8 0 0 0-3.6 0V20H10.4v-11h3.4v1.5A4.2 4.2 0 0 1 16 8z" />
                  <rect x="3" y="9" width="3.5" height="11" />
                  <circle cx="4.75" cy="5.25" r="1.5" />
                </svg>
              </span>

              {/* Pinterest — muted non-clickable until active */}
              <span
                className="footer__social-btn footer__social-btn--muted"
                aria-disabled="true"
                aria-label="Pinterest profile unavailable"
                title="Pinterest"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.6 18.8l1.6-6.2c-.4-.8-.3-2 .4-2.8.8-.9 2.3-1 3.1-.1.8.8.8 2.4.1 3.4-.6.9-1.8 1.3-2.9.8" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; 2026 {STUDIO_INFO.brand}. All Rights Reserved.
          </p>

          <button
            type="button"
            className="footer__back-top font-subtitle"
            aria-label="Back to top"
            onClick={() => onNavigate('#home')}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <p className="footer__credit">
            Designed &amp; Developed by{' '}
            <a
              href={STUDIO_INFO.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__credit-link"
            >
              {STUDIO_INFO.creditName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
