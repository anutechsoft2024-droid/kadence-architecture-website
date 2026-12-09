import { useEffect, useState } from 'react';
import logoLight from '../assets/kadence-logo-light.png';
import './PageLoader.css';

interface PageLoaderProps {
  onRevealStart: () => void;
}

export function PageLoader({ onRevealStart }: PageLoaderProps) {
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHidden(true);
      onRevealStart();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      onRevealStart();
    }, 620);

    const doneTimer = window.setTimeout(() => {
      setHidden(true);
    }, 1280);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onRevealStart]);

  if (hidden) return null;

  return (
    <div
      className={`page-loader ${exiting ? 'page-loader--exit' : ''}`}
      aria-hidden="true"
    >
      <div className="page-loader__inner">
        <img
          src={logoLight}
          alt="Kadence Architecture & Interiors"
          className="page-loader__logo"
        />
        <div className="page-loader__bar">
          <span className="page-loader__progress" />
        </div>
      </div>
    </div>
  );
}
