import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  INSPIRATION_FILTERS,
  INSPIRATION_ITEMS,
  type InspirationFilter,
  type InspirationItem,
} from '../data/studioData';
import './InspirationGallery.css';

export function InspirationGallery() {
  const [activeFilter, setActiveFilter] = useState<InspirationFilter>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems: InspirationItem[] =
    activeFilter === 'ALL'
      ? INSPIRATION_ITEMS
      : INSPIRATION_ITEMS.filter((item) => item.category === activeFilter);

  const selectedItem =
    selectedIndex !== null && visibleItems[selectedIndex]
      ? visibleItems[selectedIndex]
      : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visibleItems.length]);

  useEffect(() => {
    setSelectedIndex(null);
    const id = window.requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent('kadence:gallery-filter'));
    });
    return () => window.cancelAnimationFrame(id);
  }, [activeFilter]);

  return (
    <section
      id="inspiration"
      className="inspiration section-pad scene-3d scene-slide"
      data-scene="5"
      data-header-theme="white"
      aria-labelledby="inspiration-heading"
    >
      <div className="container inspiration__container">
        <div className="inspiration__header">
          <div>
            <p className="eyebrow">DESIGN INSPIRATION / EDITORIAL ARCHIVE</p>
            <h2 id="inspiration-heading" className="inspiration__heading font-display">
              A VISION FOR BETTER SPACES.
            </h2>
          </div>

          <div className="inspiration__disclaimer">
            <p className="inspiration__lead">
              Exploring spatial proportions, tactile natural stones, warm timber joinery,
              and serene lighting vocabularies for contemporary homes and studios.
            </p>
            <p className="inspiration__note">
              Conceptual material and spatial references curated for design direction —
              these are not completed Kadence client projects.
            </p>
          </div>
        </div>

        <div
          className="inspiration__filters"
          role="tablist"
          aria-label="Design inspiration categories"
        >
          {INSPIRATION_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`inspiration__filter-btn font-subtitle ${
                activeFilter === filter ? 'is-active' : ''
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mag-viewport js-inspiration-viewport">
          <div className="mag-track js-inspiration-track scene-3d">
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className={`mag-entry mag-entry--${item.editorialSlot} js-gallery-card layer-3d`}
                data-parallax-speed={idx % 2 === 0 ? 'slow' : 'fast'}
              >
                <button
                  type="button"
                  className="mag-entry__trigger"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Inspect conceptual inspiration: ${item.title} (${item.category})`}
                >
                  <div className="mag-entry__top-rule" aria-hidden="true">
                    <span className="font-subtitle">FOLIO 0{idx + 1}</span>
                    <span className="font-subtitle">{item.category}</span>
                  </div>

                  <div className="mag-entry__media parallax-frame js-gallery-frame">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      className="js-gallery-img"
                    />
                    <div className="mag-entry__scrim" />
                    <span className="mag-entry__badge font-subtitle">
                      CONCEPTUAL REFERENCE
                    </span>
                    <span className="mag-entry__expand" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="mag-entry__caption">
                    <h3 className="mag-entry__title font-display">{item.title}</h3>
                    <p className="mag-entry__focus">{item.spatialFocus}</p>
                    <p className="mag-entry__notes font-subtitle">{item.materialNotes}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selectedItem && (
        <div
          className="inspiration-modal dark-section"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="inspiration-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="inspiration-modal__close"
              aria-label="Close reference preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={22} strokeWidth={1.5} />
            </button>

            <div className="inspiration-modal__img-wrap">
              <img
                src={selectedItem.image.src}
                alt={selectedItem.image.alt}
                width={selectedItem.image.width}
                height={selectedItem.image.height}
              />
            </div>

            <div className="inspiration-modal__body">
              <span className="font-subtitle inspiration-modal__eyebrow">
                CONCEPTUAL REFERENCE — {selectedItem.category}
              </span>
              <h3 id="modal-title" className="font-display inspiration-modal__title">
                {selectedItem.title}
              </h3>
              <p className="inspiration-modal__focus">{selectedItem.spatialFocus}</p>
              <div className="inspiration-modal__spec">
                <span className="font-subtitle">MATERIALITY &amp; TEXTURE CUES</span>
                <p>{selectedItem.materialNotes}</p>
              </div>

              <div className="inspiration-modal__footer">
                <p className="inspiration-modal__note">
                  Conceptual references for design inspiration. These are not completed
                  Kadence client projects.
                </p>

                {visibleItems.length > 1 && (
                  <div className="inspiration-modal__nav">
                    <button
                      type="button"
                      className="inspiration-modal__nav-btn"
                      aria-label="Previous reference image"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                    >
                      <ArrowLeft size={18} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      className="inspiration-modal__nav-btn"
                      aria-label="Next reference image"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleItems.length
                        )
                      }
                    >
                      <ArrowRight size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
