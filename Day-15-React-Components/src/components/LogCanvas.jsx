import { useEffect, useRef } from 'react';
import styles from './LogCanvas.module.css';

const BRUSH_DESIGN_RADIUS = 240;
const STAMP_SPACING = 0.12;
const MOVE_STRENGTH = 0.5;
const REST_STRENGTH = 0.25;
const REST_INTERVAL_MS = 50;
const FADE_TAU_S = 1.1;
const MIN_ALPHA = 0.004;

function createBrushSprite(r) {
  const size = Math.max(2, r * 2);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.45, 'rgba(0,0,0,0.85)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return c;
}

export default function LogCanvas({ bare, moss, introRef, heroRef }) {
  const canvasRef = useRef(null);
  const clipRef = useRef(null);
  const imgBoxRef = useRef(null);
  const probeRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = canvasRef.current;
    const clipEl = clipRef.current;
    const imgBoxEl = imgBoxRef.current;
    const probeEl = probeRef.current;
    if (!heroEl || !canvas || !clipEl || !imgBoxEl || !probeEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');
    const layerCanvas = document.createElement('canvas');
    const layerCtx = layerCanvas.getContext('2d');
    const pixelCanvas = document.createElement('canvas');
    const pixelCtx = pixelCanvas.getContext('2d');
    if (!maskCtx || !layerCtx || !pixelCtx) return;

    const touchQuery = window.matchMedia('(hover: none)');
    let isTouch = touchQuery.matches;
    const onTouchChange = (e) => {
      isTouch = e.matches;
    };
    touchQuery.addEventListener('change', onTouchChange);

    let heroW = 0;
    let heroH = 0;
    let dpr = 1;
    let unit = 1;
    let clipRect = { x: 0, y: 0, w: 0, h: 0 };
    let imgRect = { x: 0, y: 0, w: 0, h: 0 };
    let brushRadius = BRUSH_DESIGN_RADIUS;
    let brushHalfMask = 120;
    let brushSprite = createBrushSprite(brushHalfMask);

    const measure = () => {
      const hBox = heroEl.getBoundingClientRect();
      const cBox = clipEl.getBoundingClientRect();
      const iBox = imgBoxEl.getBoundingClientRect();
      const pBox = probeEl.getBoundingClientRect();

      heroW = Math.round(hBox.width);
      heroH = Math.round(hBox.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      unit = pBox.width > 0 ? pBox.width / 100 : 1;

      clipRect = {
        x: cBox.left - hBox.left,
        y: cBox.top - hBox.top,
        w: cBox.width,
        h: cBox.height,
      };
      imgRect = {
        x: iBox.left - hBox.left,
        y: iBox.top - hBox.top,
        w: iBox.width,
        h: iBox.height,
      };

      if (heroW > 0 && heroH > 0) {
        canvas.width = Math.round(heroW * dpr);
        canvas.height = Math.round(heroH * dpr);
        layerCanvas.width = Math.round(heroW * dpr);
        layerCanvas.height = Math.round(heroH * dpr);
        maskCanvas.width = Math.max(1, Math.round(heroW * 0.5));
        maskCanvas.height = Math.max(1, Math.round(heroH * 0.5));
      }

      brushRadius = BRUSH_DESIGN_RADIUS * unit;
      const nextHalf = Math.max(4, Math.round(brushRadius * 0.5));
      if (nextHalf !== brushHalfMask) {
        brushHalfMask = nextHalf;
        brushSprite = createBrushSprite(brushHalfMask);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(heroEl);

    // M3 cursor tracking state
    let stamps = [];
    let pointerInside = false;
    let hasMoved = false;
    let px = 0;
    let py = 0;
    let lastX = 0;
    let lastY = 0;
    let travel = 0;
    let lastMoveTime = performance.now();
    let lastRestStamp = performance.now();

    const onPointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (!pointerInside) {
        pointerInside = true;
        hasMoved = true;
        lastX = nx;
        lastY = ny;
        travel = 0;
      }
      px = nx;
      py = ny;
      lastMoveTime = performance.now();
    };

    const onMouseOut = (e) => {
      if (!e.relatedTarget) {
        pointerInside = false;
        hasMoved = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseout', onMouseOut);

    let rafId = 0;
    const render = (nowMs) => {
      rafId = requestAnimationFrame(render);
      if (heroW <= 0 || heroH <= 0 || canvas.width === 0 || canvas.height === 0) return;
      if (!bare || !moss) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, heroW, heroH);
        return;
      }

      const now = nowMs / 1000;

      // Add stamps
      if (!isTouch && pointerInside && hasMoved) {
        const step = Math.max(2, brushRadius * STAMP_SPACING);
        const dx = px - lastX;
        const dy = py - lastY;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.5) {
          for (let d = step - travel; d <= dist; d += step) {
            stamps.push({
              x: lastX + (dx * d) / dist,
              y: lastY + (dy * d) / dist,
              strength: MOVE_STRENGTH,
              born: now,
            });
          }
          travel = (travel + dist) % step;
          lastX = px;
          lastY = py;
        } else if (
          nowMs - lastMoveTime >= REST_INTERVAL_MS &&
          nowMs - lastRestStamp >= REST_INTERVAL_MS
        ) {
          stamps.push({ x: px, y: py, strength: REST_STRENGTH, born: now });
          lastRestStamp = nowMs;
        }
      }

      const zoom = introRef.current?.zoom ?? 1;
      const pixel = Math.max(1, introRef.current?.pixel ?? 1);

      const cx = imgRect.x + imgRect.w * 0.5;
      const cy = imgRect.y + imgRect.h * 0.5;
      const w = imgRect.w * zoom;
      const h = imgRect.h * zoom;
      const x0 = cx - w * 0.5;
      const y0 = cy - h * 0.5;

      const drawScene = (targetCtx, targetW, targetH, scaleDpr) => {
        targetCtx.save();
        targetCtx.setTransform(scaleDpr, 0, 0, scaleDpr, 0, 0);
        targetCtx.clearRect(0, 0, targetW, targetH);

        // Clip to mobile/desktop clip box
        targetCtx.beginPath();
        targetCtx.rect(clipRect.x, clipRect.y, clipRect.w, clipRect.h);
        targetCtx.clip();

        targetCtx.drawImage(bare, x0, y0, w, h);

        if (isTouch) {
          targetCtx.drawImage(moss, x0, y0, w, h);
        } else if (stamps.length > 0 && maskCanvas.width > 0 && maskCanvas.height > 0) {
          maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
          stamps = stamps.filter((s) => {
            const a = s.strength * Math.exp(-(now - s.born) / FADE_TAU_S);
            if (a < MIN_ALPHA) return false;
            maskCtx.globalAlpha = a;
            maskCtx.drawImage(brushSprite, s.x * 0.5 - brushHalfMask, s.y * 0.5 - brushHalfMask);
            return true;
          });
          maskCtx.globalAlpha = 1;

          if (stamps.length > 0) {
            layerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            layerCtx.clearRect(0, 0, heroW, heroH);
            layerCtx.drawImage(moss, x0, y0, w, h);
            layerCtx.globalCompositeOperation = 'destination-in';
            layerCtx.drawImage(maskCanvas, 0, 0, heroW, heroH);
            layerCtx.globalCompositeOperation = 'source-over';

            targetCtx.setTransform(1, 0, 0, 1, 0, 0);
            targetCtx.drawImage(layerCanvas, 0, 0, targetW * scaleDpr, targetH * scaleDpr);
          }
        }
        targetCtx.restore();
      };

      if (pixel > 1.05) {
        const pw = Math.max(1, Math.floor(heroW / pixel));
        const ph = Math.max(1, Math.floor(heroH / pixel));
        if (pixelCanvas.width !== pw || pixelCanvas.height !== ph) {
          pixelCanvas.width = pw;
          pixelCanvas.height = ph;
        }
        // Render downscaled scene at 1/pixel resolution
        pixelCtx.setTransform(1, 0, 0, 1, 0, 0);
        pixelCtx.clearRect(0, 0, pw, ph);
        pixelCtx.save();
        pixelCtx.scale(pw / heroW, ph / heroH);
        pixelCtx.beginPath();
        pixelCtx.rect(clipRect.x, clipRect.y, clipRect.w, clipRect.h);
        pixelCtx.clip();
        pixelCtx.drawImage(bare, x0, y0, w, h);
        if (isTouch) {
          pixelCtx.drawImage(moss, x0, y0, w, h);
        } else if (stamps.length > 0) {
          maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
          stamps = stamps.filter((s) => {
            const a = s.strength * Math.exp(-(now - s.born) / FADE_TAU_S);
            if (a < MIN_ALPHA) return false;
            maskCtx.globalAlpha = a;
            maskCtx.drawImage(brushSprite, s.x * 0.5 - brushHalfMask, s.y * 0.5 - brushHalfMask);
            return true;
          });
          maskCtx.globalAlpha = 1;
          if (stamps.length > 0) {
            layerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            layerCtx.clearRect(0, 0, heroW, heroH);
            layerCtx.drawImage(moss, x0, y0, w, h);
            layerCtx.globalCompositeOperation = 'destination-in';
            layerCtx.drawImage(maskCanvas, 0, 0, heroW, heroH);
            layerCtx.globalCompositeOperation = 'source-over';
            pixelCtx.drawImage(layerCanvas, 0, 0, heroW, heroH);
          }
        }
        pixelCtx.restore();

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, heroW, heroH);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(pixelCanvas, 0, 0, heroW, heroH);
        ctx.imageSmoothingEnabled = true;
      } else {
        drawScene(ctx, heroW, heroH, dpr);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      touchQuery.removeEventListener('change', onTouchChange);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, [bare, moss, introRef, heroRef]);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div ref={clipRef} className={styles.clipBox} aria-hidden="true">
        <div ref={imgBoxRef} className={styles.imageBox} />
      </div>
      <div ref={probeRef} className={styles.unitProbe} aria-hidden="true" />
    </>
  );
}
