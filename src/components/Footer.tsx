import { ArrowUp } from 'lucide-react';
import logoLight from '../assets/kadence-logo-light.png';
import { NAV_LINKS, SERVICES, STUDIO_INFO } from '../data/studioData';
import './Footer.css';

interface FooterProps {
  onNavigate: (href: string) => void;
}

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
      <div className="footer__watermark font-display js-footer-watermark" aria-hidden="true">
        KADENCE ARCHITECTURE &amp; INTERIORS
      </div>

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
              Architects &amp; interior designers in Hyderabad crafting contemporary
              residential architecture, thoughtful home interiors, and turnkey spaces.
            </p>
            <p className="footer__location font-subtitle">{STUDIO_INFO.shortLocation}</p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading font-subtitle">NAVIGATION</h3>
            <ul className="footer__list">
              {[
                ...NAV_LINKS.filter((item) => item.href !== '#approach'),
                { label: 'CONTACT', href: '#contact' },
              ].map((item) => (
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
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" onClick={(e) => handleLink(e, '#services')}>
                    {service.title}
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
