import { useEffect, useRef, useState } from 'react';
import { appConfig } from '../config/env';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!appConfig.enableCursor) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    document.documentElement.classList.add('has-coe-cursor');

    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target;
      const isInteractive = Boolean(
        target && target.closest && target.closest('button, a, input, select')
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-coe-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  if (!appConfig.enableCursor) return null;

  return (
    <div
      ref={cursorRef}
      className={`coe-cursor ${visible ? 'is-on' : ''} ${hovering ? 'is-hover' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16" fill="none">
        <circle
          className="coe-cursor__ring"
          cx="8"
          cy="8"
          r="7.75"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />
        <circle className="coe-cursor__dot" cx="8" cy="8" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
