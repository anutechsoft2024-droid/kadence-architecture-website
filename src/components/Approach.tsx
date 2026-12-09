import { useEffect, useState } from 'react';
import { APPROACH_STAGES } from '../data/studioData';
import './Approach.css';

export function Approach() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ index: number }>;
      setActiveStage(custom.detail.index);
    };
    window.addEventListener('kadence:approach-stage', handler);
    return () => window.removeEventListener('kadence:approach-stage', handler);
  }, []);

  return (
    <section
      id="approach"
      className="approach dark-section section-pad scene-3d scene-slide"
      data-scene="6"
      data-header-theme="charcoal"
      aria-labelledby="approach-heading"
    >
      <div className="container approach__grid">
        <div className="approach__sticky layer-3d">
          <p className="eyebrow eyebrow--light js-fade-up">OUR APPROACH.</p>

          <h2 id="approach-heading" className="approach__heading font-display js-reveal-heading">
            <span className="reveal-line-wrap">
              <span className="reveal-line">FROM FIRST IDEA</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line">TO THOUGHTFUL SPACE.</span>
            </span>
          </h2>

          <p className="approach__intro js-fade-up">
            Every architectural commission and interior design project in Hyderabad moves
            through four deliberate stages — uniting lifestyle research, spatial design,
            technical detailing, and coordinated delivery.
          </p>

          <div className="approach__visual-stack parallax-frame js-approach-3d" aria-hidden="true">
            {APPROACH_STAGES.map((stage, idx) => (
              <div
                key={stage.number}
                className={`approach__visual-slide ${
                  activeStage === idx ? 'is-active' : ''
                }`}
              >
                <img
                  src={stage.image.src}
                  alt={stage.image.alt}
                  width={stage.image.width}
                  height={stage.image.height}
                  loading="lazy"
                />
                <span className="approach__visual-caption font-subtitle">
                  {stage.number} — {stage.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="approach__timeline">
          <div className="approach__rail" aria-hidden="true">
            <span className="approach__rail-fill js-approach-rail" />
          </div>

          <ol className="approach__stages">
            {APPROACH_STAGES.map((stage, idx) => (
              <li
                key={stage.number}
                className={`approach-stage js-approach-stage ${
                  activeStage === idx ? 'is-active' : ''
                }`}
                data-stage-index={idx}
              >
                <div className="approach-stage__marker" aria-hidden="true">
                  <span className="approach-stage__dot" />
                </div>

                <div className="approach-stage__card">
                  <div className="approach-stage__header">
                    <span className="approach-stage__num font-subtitle">
                      {stage.number}
                    </span>
                    <h3 className="approach-stage__title font-display">
                      {stage.number} — {stage.title}
                    </h3>
                  </div>

                  <p className="approach-stage__lead">{stage.description}</p>
                  <p className="approach-stage__detail">{stage.detail}</p>

                  <div className="approach-stage__mobile-img parallax-frame">
                    <img
                      src={stage.image.src}
                      alt={stage.image.alt}
                      width={stage.image.width}
                      height={stage.image.height}
                      loading="lazy"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
