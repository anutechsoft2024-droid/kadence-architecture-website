import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';
import './FAQ.css';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="faq section-pad scene-3d scene-slide"
      data-scene="8"
      data-header-theme="white"
      aria-labelledby="faq-heading"
    >
      <div className="container faq__grid">
        <div className="faq__intro">
          <p className="eyebrow js-fade-up">FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="faq-heading" className="faq__heading font-display js-reveal-heading">
            <span className="reveal-line-wrap">
              <span className="reveal-line">STUDIO</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="reveal-line">ANSWERS.</span>
            </span>
          </h2>
          <p className="faq__lead js-fade-up">
            Practical answers about engaging architects and interior designers at{' '}
            Kadence Architecture &amp; Interiors in Hyderabad for new homes, apartments,
            modular kitchens, and turnkey commercial projects.
          </p>
        </div>

        <div className="faq__list js-fade-up">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;

            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq-item__heading">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span className="faq-item__num font-subtitle">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="faq-item__question">{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? (
                        <Minus size={18} strokeWidth={1.5} />
                      ) : (
                        <Plus size={18} strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="faq-item__panel"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
