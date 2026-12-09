import { STUDIO_INFO } from '../data/studioData';
import './Founder.css';

export function Founder() {
  return (
    <section
      id="founder"
      className="founder section-pad scene-3d scene-slide"
      data-scene="7"
      data-header-theme="white"
      aria-labelledby="founder-heading"
    >
      <div className="founder__backdrop js-founder-backdrop" aria-hidden="true" />

      <div className="container founder__grid">
        <div className="founder__portrait-col layer-3d js-founder-portrait">
          <figure
            className="founder__portrait-frame"
            aria-label={`Reserved portrait placement for ${STUDIO_INFO.founderDesignation} ${STUDIO_INFO.founder}`}
          >
            <div className="founder__frame-grid" aria-hidden="true">
              <span className="founder__crosshair founder__crosshair--h" />
              <span className="founder__crosshair founder__crosshair--v" />
              <span className="founder__corner founder__corner--tl" />
              <span className="founder__corner founder__corner--tr" />
              <span className="founder__corner founder__corner--bl" />
              <span className="founder__corner founder__corner--br" />
            </div>

            <div className="founder__portrait-placeholder">
              <span className="font-subtitle founder__placeholder-tag">
                PORTRAIT RESERVED
              </span>
              <p className="founder__placeholder-name font-display">
                {STUDIO_INFO.founder}
              </p>
              <p className="founder__placeholder-role font-subtitle">
                {STUDIO_INFO.founderDesignation}
              </p>
              <p className="founder__placeholder-sub">
                Space reserved for official studio portrait photography
              </p>
            </div>
          </figure>
        </div>

        <div className="founder__content layer-3d js-founder-copy">
          <p className="eyebrow js-fade-up">MEET THE FOUNDER.</p>

          <h2 id="founder-heading" className="founder__heading font-display js-reveal-heading">
            <span className="reveal-line-wrap">
              <span className="reveal-line">A PERSONAL</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line">APPROACH</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line">TO DESIGN.</span>
            </span>
          </h2>

          <div className="founder__identity js-fade-up">
            <h3 className="founder__name font-display">{STUDIO_INFO.founder}</h3>
            <p className="founder__role font-subtitle">
              {STUDIO_INFO.founderDesignation}
            </p>
            <p className="founder__studio font-subtitle">{STUDIO_INFO.brand}</p>
          </div>

          <div className="founder__bio js-fade-up">
            <p>
              As {STUDIO_INFO.founderDesignation} of {STUDIO_INFO.brand},{' '}
              {STUDIO_INFO.founder} brings disciplined architectural judgement and a
              deeply personal perspective to every residential and commercial space across{' '}
              {STUDIO_INFO.shortLocation}.
            </p>
            <p>
              Her studio practice translates how people inhabit rooms into clear spatial
              planning, balanced daylight, enduring materiality, and functional
              interiors — staying directly involved from first brief and sketch concepts
              through technical detailing and execution coordination.
            </p>
          </div>

          <div className="founder__signature js-fade-up">
            <div>
              <span className="font-subtitle founder__meta-label">STUDIO BASE</span>
              <p>{STUDIO_INFO.location}</p>
            </div>
            <div>
              <span className="font-subtitle founder__meta-label">DIRECT CONTACT</span>
              <a href={STUDIO_INFO.emailHref}>{STUDIO_INFO.email}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
