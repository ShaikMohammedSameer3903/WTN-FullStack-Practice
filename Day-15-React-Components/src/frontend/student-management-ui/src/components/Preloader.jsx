import { useEffect, useState } from 'react';
import { appConfig } from '../config/env';

const STATUS_WORDS = ['Rising', 'Connecting', 'Ready'];

export default function Preloader({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> full -> morph -> ready -> done

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setPhase('ready');
      return;
    }

    let rafId;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase('full');
        setTimeout(() => setPhase('morph'), 350);
        setTimeout(() => setPhase('ready'), 1250);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleEnter = () => {
    setPhase('done');
    setTimeout(() => {
      onEnter();
    }, 850);
  };

  const statusText =
    progress < 40 ? STATUS_WORDS[0] : progress < 90 ? STATUS_WORDS[1] : STATUS_WORDS[2];
  const padded = String(progress).padStart(3, '0');

  const classes = [
    'coe-preloader',
    phase === 'full' || phase === 'morph' || phase === 'ready' || phase === 'done' ? 'is-full' : '',
    phase === 'morph' || phase === 'ready' || phase === 'done' ? 'is-morph' : '',
    phase === 'ready' || phase === 'done' ? 'is-ready' : '',
    phase === 'done' ? 'is-done' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      style={{ '--load': progress }}
      role="status"
      aria-live="polite"
    >
      <p className="coe-preloader__top coe-caps">{appConfig.preloaderTagline}</p>

      <div className="coe-preloader__frame">
        <p className="coe-preloader__title coe-display">
          {appConfig.appTitle}
        </p>
      </div>

      <div className="coe-preloader__enter">
        <button
          type="button"
          className="coe-btn-frame coe-display"
          onClick={handleEnter}
          disabled={phase !== 'ready'}
        >
          Enter
        </button>
      </div>

      <p className="coe-preloader__count coe-caps">{padded}</p>
      <p className="coe-preloader__status coe-caps">{statusText}</p>
      <p className="coe-preloader__hint coe-caps">{appConfig.preloaderHint}</p>
    </div>
  );
}
