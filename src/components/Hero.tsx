import { ArrowDownRight } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/imageAssets';
import { STUDIO_INFO } from '../data/studioData';
import './Hero.css';

interface HeroProps {
  onNavigate: (href: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const heroImg = IMAGE_ASSETS.heroResidence;

  return (
    <section
      id="home"
      className="hero dark-section scene-3d scene-slide"
      data-scene="0"
      data-header-theme="transparent"
      aria-label="Kadence Architecture & Interiors Hero"
    >
      <div className="hero__media layer-3d" aria-hidden="true">
        <img
          src={heroImg.src}
          alt={heroImg.alt}
          width={heroImg.width}
          height={heroImg.height}
          loading="eager"
          fetchPriority="high"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content layer-3d">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light hero__eyebrow">
            ARCHITECTS &amp; INTERIOR DESIGNERS — HYDERABAD
          </p>

          <h1 className="hero__headline font-display">
            <span className="reveal-line-wrap">
              <span className="reveal-line hero__line">SPACES THAT</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line hero__line">INSPIRE LIVING.</span>
            </span>
          </h1>

          <p className="hero__supporting">
            Contemporary architecture and bespoke residential &amp; commercial interiors
            in Hyderabad — balancing natural light, spatial clarity, and quiet material
            craft.
          </p>

          <div className="hero__actions">
            <a
              href="#projects"
              className="btn-mono btn-mono--primary-light hero__cta"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#projects');
              }}
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowDownRight size={17} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn-mono btn-mono--outline-light hero__cta"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
            >
              DISCUSS YOUR SPACE
            </a>
          </div>
        </div>

        <div className="hero__meta">
          <span className="hero__location font-subtitle">
            {STUDIO_INFO.shortLocation.toUpperCase()}
          </span>
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll-indicator"
        aria-label="Scroll to About Kadence"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('#about');
        }}
      >
        <span className="hero__scroll-text font-subtitle">SCROLL</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-thumb" />
        </span>
      </a>
    </section>
  );
}
