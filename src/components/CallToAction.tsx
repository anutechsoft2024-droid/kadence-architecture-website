import { ArrowUpRight } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/imageAssets';
import './CallToAction.css';

interface CallToActionProps {
  onNavigate: (href: string) => void;
}

export function CallToAction({ onNavigate }: CallToActionProps) {
  const ctaImg = IMAGE_ASSETS.ctaPavilion;

  return (
    <section
      id="cta"
      className="cta-band dark-section scene-3d scene-slide"
      data-scene="9"
      data-header-theme="charcoal"
      aria-labelledby="cta-heading"
    >
      <div className="cta-band__media layer-3d" aria-hidden="true">
        <img
          src={ctaImg.src}
          alt={ctaImg.alt}
          width={ctaImg.width}
          height={ctaImg.height}
          loading="lazy"
          className="js-cta-bg"
        />
        <div className="cta-band__overlay" />
      </div>

      <div className="container cta-band__inner layer-3d">
        <p className="eyebrow eyebrow--light js-fade-up">START A DIALOGUE.</p>

        <h2 id="cta-heading" className="cta-band__heading font-display js-cta-headline">
          LET&apos;S CREATE
          <br />
          SOMETHING MEANINGFUL.
        </h2>

        <p className="cta-band__supporting js-fade-up">
          Planning a custom home, villa renovation, apartment interior, or workspace in
          Hyderabad? Let&apos;s begin a thoughtful architectural conversation.
        </p>

        <div className="cta-band__action js-fade-up">
          <a
            href="#contact"
            className="btn-mono btn-mono--primary-light"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#contact');
            }}
          >
            <span>DISCUSS YOUR PROJECT</span>
            <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
