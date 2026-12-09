import { IMAGE_ASSETS } from '../data/imageAssets';
import './Philosophy.css';

export function Philosophy() {
  const bgImg = IMAGE_ASSETS.philosophyPavilion;
  const fgImg = IMAGE_ASSETS.philosophyGeometry;
  const detailImg = IMAGE_ASSETS.philosophyConcrete;

  return (
    <section
      id="philosophy"
      className="philosophy dark-section scene-slide scene-3d"
      data-scene="2"
      data-header-theme="charcoal"
      aria-labelledby="philosophy-heading"
    >
      <div className="philosophy__stage">
        <div className="container">
          <div className="philosophy__header">
            <p className="eyebrow eyebrow--light js-fade-up">OUR PHILOSOPHY.</p>
            <h2
              id="philosophy-heading"
              className="philosophy__heading font-display js-philosophy-headline"
            >
              GOOD DESIGN IS FELT,
              <br />
              NOT JUST SEEN.
            </h2>
          </div>

          <div className="philosophy__layout">
            <div className="philosophy__text js-philosophy-copy">
              <p className="philosophy__lead">
                Lasting architecture relies on restraint: how daylight crosses a wall, how
                air moves through rooms, and how materials feel underfoot.
              </p>
              <p className="philosophy__body">
                Across every architectural plan and interior scheme we craft in
                Hyderabad, form follows climate, family routine, and clear proportion rather
                than passing visual trends — letting calm spaces elevate everyday life.
              </p>

              <div className="philosophy__principles">
                <div className="philosophy__principle">
                  <span className="font-subtitle">01 / PROPORTION &amp; LIGHT</span>
                  <p>
                    Balanced ceiling heights, cross-ventilation, and shaded glazing tuned
                    to the Deccan climate.
                  </p>
                </div>
                <div className="philosophy__principle">
                  <span className="font-subtitle">02 / MATERIAL HONESTY</span>
                  <p>
                    Tactile natural stone, solid timber, lime-based finishes, and crisp
                    steel built to age with grace.
                  </p>
                </div>
              </div>
            </div>

            <div className="philosophy__media">
              <div className="philosophy__primary-frame parallax-frame js-philosophy-bg-wrap">
                <img
                  src={bgImg.src}
                  alt={bgImg.alt}
                  width={bgImg.width}
                  height={bgImg.height}
                  loading="lazy"
                  className="js-philosophy-bg"
                />
              </div>

              <div className="philosophy__secondary-frame parallax-frame js-philosophy-fg-wrap">
                <img
                  src={fgImg.src}
                  alt={fgImg.alt}
                  width={fgImg.width}
                  height={fgImg.height}
                  loading="lazy"
                  className="philosophy__monochrome-img js-philosophy-fg"
                />
              </div>

              <div className="philosophy__accent-frame parallax-frame js-philosophy-accent">
                <img
                  src={detailImg.src}
                  alt={detailImg.alt}
                  width={detailImg.width}
                  height={detailImg.height}
                  loading="lazy"
                  className="philosophy__monochrome-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
