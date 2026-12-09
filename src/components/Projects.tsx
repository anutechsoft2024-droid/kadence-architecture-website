import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  CONCEPTUAL_PROJECTS,
  PROJECT_CATEGORIES,
  type ConceptualProject,
  type ProjectCategory,
} from '../data/studioData';
import './Projects.css';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleProjects: ConceptualProject[] =
    activeCategory === 'All'
      ? CONCEPTUAL_PROJECTS
      : CONCEPTUAL_PROJECTS.filter((item) => item.category === activeCategory);

  const selectedProject =
    selectedIndex !== null && visibleProjects[selectedIndex]
      ? visibleProjects[selectedIndex]
      : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleProjects.length) % visibleProjects.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visibleProjects.length]);

  useEffect(() => {
    setSelectedIndex(null);
    const id = window.requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent('kadence:projects-filter'));
    });
    return () => window.cancelAnimationFrame(id);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="projects section-pad scene-3d scene-slide"
      data-scene="3"
      data-header-theme="white"
      aria-labelledby="projects-heading"
    >
      <div className="container projects__container">
        <div className="projects__header">
          <div>
            <p className="eyebrow">CONCEPTUAL DESIGN INSPIRATION</p>
            <h2 id="projects-heading" className="projects__heading font-display">
              SPACES IN MIND.
              <br />
              DESIGNS IN PROGRESS.
            </h2>
          </div>

          <div className="projects__intro-block">
            <span className="projects__badge font-subtitle">
              CONCEPTUAL DESIGN INSPIRATION
            </span>
            <p className="projects__intro-copy">
              Architectural and interior design studies spanning modern Hyderabad homes,
              living rooms, bedrooms, modular kitchens, and workplaces — curated solely as
              conceptual design references, not completed client projects.
            </p>
          </div>
        </div>

        <div
          className="projects__filters"
          role="tablist"
          aria-label="Conceptual project exploration categories"
        >
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`projects__filter-btn font-subtitle ${
                activeCategory === category ? 'is-active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects__viewport js-projects-viewport">
          <div className="projects__track js-projects-track scene-3d">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`project-card project-card--${project.layoutVariant} js-project-card layer-3d`}
                data-depth-dir={idx % 2 === 0 ? 'left' : 'right'}
              >
                <button
                  type="button"
                  className="project-card__trigger"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View conceptual exploration: ${project.title} (${project.category})`}
                >
                  <div className="project-card__media parallax-frame js-project-frame">
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                      className="js-project-img"
                    />
                    <div className="project-card__scrim" />
                    <span className="project-card__tag font-subtitle">
                      CONCEPTUAL DESIGN INSPIRATION
                    </span>
                    <span className="project-card__expand" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="font-subtitle project-card__code">{project.code}</span>
                      <span className="font-subtitle project-card__cat">{project.category}</span>
                    </div>
                    <h3 className="project-card__title font-display">{project.title}</h3>
                    <p className="project-card__summary">{project.summary}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="inspiration-modal dark-section"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="inspiration-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="inspiration-modal__close"
              aria-label="Close conceptual exploration preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={22} strokeWidth={1.5} />
            </button>

            <div className="inspiration-modal__img-wrap">
              <img
                src={selectedProject.image.src}
                alt={selectedProject.image.alt}
                width={selectedProject.image.width}
                height={selectedProject.image.height}
              />
            </div>

            <div className="inspiration-modal__body">
              <span className="font-subtitle inspiration-modal__eyebrow">
                CONCEPTUAL DESIGN INSPIRATION — {selectedProject.category}
              </span>
              <h3 id="project-modal-title" className="font-display inspiration-modal__title">
                {selectedProject.title}
              </h3>
              <p className="inspiration-modal__focus">{selectedProject.summary}</p>
              <div className="inspiration-modal__spec">
                <span className="font-subtitle">SPATIAL &amp; MATERIAL DIRECTION</span>
                <p>{selectedProject.spatialNotes}</p>
              </div>

              <div className="inspiration-modal__footer">
                <p className="inspiration-modal__note">
                  {selectedProject.locationContext}. Conceptual architectural reference curated
                  by Kadence Architecture &amp; Interiors — not a completed client project.
                </p>

                {visibleProjects.length > 1 && (
                  <div className="inspiration-modal__nav">
                    <button
                      type="button"
                      className="inspiration-modal__nav-btn"
                      aria-label="Previous conceptual study"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleProjects.length) % visibleProjects.length
                        )
                      }
                    >
                      <ArrowLeft size={18} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      className="inspiration-modal__nav-btn"
                      aria-label="Next conceptual study"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleProjects.length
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
