import { useEffect, useRef, useState } from 'react';
import { appConfig } from '../config/env';
import styles from './Cursor.module.css';

export default function Cursor() {
  const discRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!appConfig.enableCursor) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    document.documentElement.classList.add('has-easylog-cursor');

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let hasMoved = false;
    let lastTime = performance.now();
    let rafId = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        curX = targetX;
        curY = targetY;
        hasMoved = true;
      }
      setVisible(true);
    };

    const onLeave = () => {
      setVisible(false);
    };

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      if (!hasMoved || !discRef.current) return;

      const k = 1 - Math.pow(0.7, dt / 16.67);
      curX += (targetX - curX) * k;
      curY += (targetY - curY) * k;

      discRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-easylog-cursor');
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  if (!appConfig.enableCursor) return null;

  return (
    <div
      ref={discRef}
      className={`${styles.disc} ${visible ? styles.visible : ''}`}
      aria-hidden="true"
    />
  );
}
