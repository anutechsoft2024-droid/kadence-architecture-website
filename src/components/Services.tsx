import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import './Services.css';

interface ServicesProps {
  onNavigate: (href: string) => void;
}

function ServiceIcon({ id }: { id: ServiceItem['id'] }) {
  if (id === 'architecture') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="service-row__svg" aria-hidden="true">
        <path d="M8 40V16L24 8L40 16V40" stroke="currentColor" strokeWidth="1.35" />
        <path d="M4 40H44" stroke="currentColor" strokeWidth="1.35" />
        <path d="M18 40V24H30V40" stroke="currentColor" strokeWidth="1.35" />
        <path d="M24 8V24" stroke="currentColor" strokeWidth="1.15" strokeDasharray="2.5 2.5" />
      </svg>
    );
  }
  if (id === 'interior') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="service-row__svg" aria-hidden="true">
        <rect x="7" y="9" width="34" height="30" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7 22H25V39" stroke="currentColor" strokeWidth="1.35" />
        <path d="M25 16H41" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="33" cy="28" r="4" stroke="currentColor" strokeWidth="1.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className="service-row__svg" aria-hidden="true">
      <rect x="8" y="8" width="14" height="14" stroke="currentColor" strokeWidth="1.35" />
      <rect x="26" y="26" width="14" height="14" stroke="currentColor" strokeWidth="1.35" />
      <path d="M22 15H33V26" stroke="currentColor" strokeWidth="1.35" />
      <path d="M15 22V33H26" stroke="currentColor" strokeWidth="1.15" strokeDasharray="2.5 2.5" />
      <circle cx="33" cy="15" r="2" fill="currentColor" />
      <circle cx="15" cy="33" r="2" fill="currentColor" />
    </svg>
  );
}

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section
      id="services"
      className="services section-pad scene-3d scene-slide"
      data-scene="4"
      data-header-theme="white"
      aria-labelledby="services-heading"
    >
      <div className="container services__container">
        <div className="services__header">
          <div>
            <p className="eyebrow">OUR SERVICES.</p>
            <h2 id="services-heading" className="services__heading font-display">
              OUR EXPERTISE. YOUR VISION.
            </h2>
          </div>

          <div className="services__tabs" role="navigation" aria-label="Service pillars">
            {SERVICES.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                className={`services__tab js-service-tab ${idx === 0 ? 'is-active' : ''}`}
                onClick={() => onNavigate(`#service-${idx}`)}
              >
                <span className="font-subtitle">{service.index}</span>
                <span className="font-subtitle">{service.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="services__stage scene-3d">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className={`service-row js-service-row layer-3d ${
                idx === 0 ? 'is-first' : ''
              }`}
            >
              <div className="service-row__copy js-service-copy">
                <div className="service-row__meta">
                  <span className="service-row__num font-display js-service-num">
                    {service.index}
                  </span>
                  <div className="service-row__icon-wrap">
                    <ServiceIcon id={service.id} />
                  </div>
                </div>

                <h3 className="service-row__title font-display">
                  {service.index} — {service.title}
                </h3>
                <p className="service-row__desc">{service.description}</p>

                <ul className="service-row__list">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="service-row__link font-subtitle"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#contact');
                  }}
                >
                  <span>DISCUSS {service.title}</span>
                  <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <div className="service-row__visual scene-3d">
                <div
                  className={`service-row__frame parallax-frame layer-3d js-service-frame ${
                    service.id === 'turnkey' ? 'service-row__frame--tall' : ''
                  }`}
                >
                  <img
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    loading="lazy"
                    className="js-service-img"
                  />
                </div>
                <span className="service-row__caption font-subtitle">
                  {service.index} — {service.title} (CONCEPTUAL REFERENCE)
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
