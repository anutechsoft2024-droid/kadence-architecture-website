import { IMAGE_ASSETS } from '../data/imageAssets';
import { ABOUT_PILLARS, STUDIO_INFO } from '../data/studioData';
import './Introduction.css';

export function Introduction() {
  const introImg = IMAGE_ASSETS.introFacade;

  return (
    <section
      id="about"
      className="intro section-pad scene-3d scene-slide"
      data-scene="1"
      data-header-theme="white"
      aria-labelledby="intro-heading"
    >
      <div className="intro__bg-accent" aria-hidden="true" />

      <div className="container intro__grid">
        <div className="intro__content layer-3d">
          <p className="eyebrow js-fade-up">ABOUT KADENCE.</p>

          <h2 id="intro-heading" className="intro__heading font-display js-intro-heading">
            <span className="reveal-line-wrap">
              <span className="reveal-line">DESIGNING SPACES.</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line">SHAPING EXPERIENCES.</span>
            </span>
          </h2>

          <div className="intro__narrative js-fade-up">
            <p>
              <strong>{STUDIO_INFO.brand}</strong> is a contemporary architectural
              practice and interior design studio in Hyderabad, founded by{' '}
              <strong>
                {STUDIO_INFO.founderDesignation} {STUDIO_INFO.founder}
              </strong>
              .
            </p>
            <p>
              Working across independent plots, modern apartments, and commercial
              interiors in Telangana, the studio pairs climate-responsive spatial
              planning with bespoke residential interior design, modular kitchens, and
              coordinated turnkey execution tailored to modern Indian living.
            </p>
          </div>

          <div className="intro__pillars" aria-label="Studio Practice Focus">
            <p className="intro__pillars-label font-subtitle">CORE CAPABILITIES</p>
            <ul className="intro__pillars-grid">
              {ABOUT_PILLARS.map((pillar, i) => (
                <li key={pillar} className="intro__pillar-item js-intro-pillar">
                  <span className="intro__pillar-num font-subtitle">0{i + 1}</span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="intro__visual scene-3d">
          <div className="intro__image-frame parallax-frame layer-3d js-intro-3d-frame">
            <img
              src={introImg.src}
              alt={introImg.alt}
              width={introImg.width}
              height={introImg.height}
              loading="lazy"
              className="js-intro-parallax"
            />
          </div>
          <p className="intro__caption font-subtitle js-fade-up">
            CONCEPTUAL REFERENCE — FORM, DAYLIGHT &amp; MATERIAL HONESTY
          </p>
        </div>
      </div>
    </section>
  );
}
