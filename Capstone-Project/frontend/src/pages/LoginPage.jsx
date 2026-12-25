import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { extractErrorMessage } from '../api/capstoneApi';
import LogCanvas from '../components/LogCanvas';
import Nav from '../components/Nav';
import { appConfig } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { loadLogImages } from '../lib/loadImages';
import { validateLoginForm, validateRegisterAccountForm } from '../utils/validators';
import styles from './Login.module.css';

const INTRO_ZOOM = 2.6;
const INTRO_PIXEL_LOG2 = 6;

function renderChars(text) {
  return Array.from(text).map((ch, idx) => (
    <span key={idx} className={styles.char}>
      {ch}
    </span>
  ));
}

export default function LoginPage() {
  const { login, registerAccount } = useAuth();
  const navigate = useNavigate();

  const heroRef = useRef(null);
  const navRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const leadRef = useRef(null);
  const actionTextRef = useRef(null);
  const ctaRef = useRef(null);
  const bottomBarRef = useRef(null);
  const counterRef = useRef(null);
  const usernameInputRef = useRef(null);

  const introRef = useRef({ zoom: INTRO_ZOOM, pixel: Math.pow(2, INTRO_PIXEL_LOG2) });

  const [images, setImages] = useState({ bare: null, moss: null });
  const [counterVal, setCounterVal] = useState(0);

  const [signInOpen, setSignInOpen] = useState(false);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', password: '', fullName: '', email: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      introRef.current.zoom = 1;
      introRef.current.pixel = 1;
    }

    const counterProxy = { value: 0 };
    const quickProgress = gsap.quickTo(counterProxy, 'value', {
      duration: 0.4,
      ease: 'power1.out',
      onUpdate: () => {
        if (!cancelled) {
          setCounterVal(Math.round(counterProxy.value * 100));
        }
      },
    });

    let maxProgress = 0;
    const onProgress = (p) => {
      if (cancelled) return;
      if (p > maxProgress) {
        maxProgress = p;
        quickProgress(maxProgress * 0.9);
      }
    };

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline();

      if (reducedMotion) {
        introRef.current.zoom = 1;
        introRef.current.pixel = 1;
        tl.to(
          [
            navRef.current,
            leadRef.current,
            bottomBarRef.current,
            actionTextRef.current,
            ctaRef.current,
          ],
          { opacity: 1, duration: 0.25, ease: 'power1.out' },
          0
        );
        const allChars = [
          ...(line1Ref.current?.querySelectorAll(`.${styles.char}`) || []),
          ...(line2Ref.current?.querySelectorAll(`.${styles.char}`) || []),
        ];
        tl.to(allChars, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 0);
        return;
      }

      tl.fromTo(
        navRef.current,
        { opacity: 0, filter: 'blur(6px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.35, ease: 'power2.out', clearProps: 'filter' },
        0
      );

      const chars1 = line1Ref.current?.querySelectorAll(`.${styles.char}`) || [];
      const chars2 = line2Ref.current?.querySelectorAll(`.${styles.char}`) || [];

      tl.fromTo(
        chars1,
        { opacity: 0, filter: 'blur(12px)', xPercent: -20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          xPercent: 0,
          duration: 0.45,
          ease: 'power2.out',
          stagger: 0.015,
          clearProps: 'filter,transform',
        },
        0.05
      );

      tl.fromTo(
        chars2,
        { opacity: 0, filter: 'blur(12px)', xPercent: -20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          xPercent: 0,
          duration: 0.45,
          ease: 'power2.out',
          stagger: 0.015,
          clearProps: 'filter,transform',
        },
        0.05
      );

      tl.fromTo(
        [leadRef.current, actionTextRef.current, ctaRef.current, bottomBarRef.current],
        { opacity: 0, filter: 'blur(8px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'filter',
        },
        0.15
      );
    }, heroRef);

    let canvasCtx = null;

    loadLogImages(appConfig.logBareUrl, appConfig.logMossUrl, onProgress, controller.signal)
      .catch((err) => {
        if (!cancelled && err?.name !== 'AbortError') {
          console.error('Failed to load log images:', err);
        }
        return { bare: null, moss: null };
      })
      .then((loadedImgs) => {
        if (cancelled) return;
        setImages(loadedImgs);

        canvasCtx = gsap.context(() => {
          const tl = gsap.timeline();
          if (reducedMotion) {
            if (counterRef.current) counterRef.current.style.opacity = '0';
            return;
          }

          tl.to(
            counterProxy,
            {
              value: 1,
              duration: 0.35,
              ease: 'power1.out',
              onUpdate: () => setCounterVal(Math.round(counterProxy.value * 100)),
            },
            0
          );

          tl.to(introRef.current, { zoom: 1, duration: 0.65, ease: 'expo.out' }, 0);

          const pixProxy = { log2: INTRO_PIXEL_LOG2 };
          tl.to(
            pixProxy,
            {
              log2: 0,
              duration: 0.65,
              ease: 'none',
              onUpdate: () => {
                introRef.current.pixel = Math.pow(2, pixProxy.log2);
              },
            },
            0
          );

          tl.to(counterRef.current, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.35);
        }, heroRef);
      });

    return () => {
      cancelled = true;
      controller.abort();
      gsap.killTweensOf(counterProxy);
      gsapCtx.revert();
      if (canvasCtx) canvasCtx.revert();
    };
  }, []);

  useEffect(() => {
    if (!signInOpen) return;
    usernameInputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSignInOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [signInOpen]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setServerError('');
  };

  const applyDemoUser = (username, password) => {
    setMode('login');
    setForm({ username, password, fullName: '', email: '' });
    setErrors({});
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors =
      mode === 'login' ? validateLoginForm(form) : validateRegisterAccountForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      if (mode === 'login') {
        await login({ username: form.username.trim(), password: form.password });
      } else {
        await registerAccount({
          username: form.username.trim(),
          password: form.password,
          fullName: form.fullName.trim(),
          email: form.email.trim(),
        });
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Authentication failed. Check API Gateway (:8090).'));
    } finally {
      setSubmitting(false);
    }
  };

  const paddedCounter = String(counterVal).padStart(2, '0');

  return (
    <main ref={heroRef} className={styles.hero}>
      <LogCanvas bare={images.bare} moss={images.moss} introRef={introRef} heroRef={heroRef} />

      <Nav ref={navRef} onOpenSignIn={() => setSignInOpen(true)} />

      <div className={styles.topGroup}>
        <h1 className={styles.headline} aria-label={`${appConfig.heroLine1} ${appConfig.heroLine2}`}>
          <span ref={line1Ref} className={styles.lineSerif} aria-hidden="true">
            {renderChars(appConfig.heroLine1)}
          </span>
          <span ref={line2Ref} className={styles.lineSans} aria-hidden="true">
            {renderChars(appConfig.heroLine2)}
          </span>
        </h1>

        <p ref={leadRef} className={styles.lead}>
          {appConfig.heroLead}
        </p>
      </div>

      <div className={styles.actionBlock}>
        <p ref={actionTextRef} className={styles.actionText}>
          {appConfig.heroActionCopy}
        </p>
        <button
          ref={ctaRef}
          type="button"
          className={styles.cta}
          onClick={() => setSignInOpen(true)}
        >
          {appConfig.heroCta}
        </button>
      </div>

      <div ref={bottomBarRef} className={styles.bottomBar}>
        <div className={styles.bottomLeft}>
          <span className={styles.arrowCircle} aria-hidden="true">
            ↓
          </span>
          <span className={styles.bottomText}>Move cursor over the log · Sign in with JWT RBAC</span>
        </div>
        <span className={styles.bottomText}>20–26</span>
      </div>

      <p ref={counterRef} className={styles.counter} aria-hidden="true">
        {paddedCounter}
        <span className={styles.percent}>%</span>
      </p>

      {signInOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="signin-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSignInOpen(false);
          }}
        >
          <form className={styles.modalCard} onSubmit={handleSubmit} noValidate>
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalEyebrow}>{appConfig.brandName} · Capstone</span>
                <h2 id="signin-heading" className={styles.modalTitle}>
                  {mode === 'login' ? 'Portal Sign In' : 'Student Sign-Up'}
                </h2>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSignInOpen(false)}
                aria-label="Close sign in"
              >
                ✕
              </button>
            </div>

            <div className={styles.tabRow}>
              <button
                type="button"
                className={`${styles.tabBtn} ${mode === 'login' ? styles.tabBtnActive : ''}`}
                onClick={() => {
                  setMode('login');
                  setErrors({});
                  setServerError('');
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`${styles.tabBtn} ${mode === 'register' ? styles.tabBtnActive : ''}`}
                onClick={() => {
                  setMode('register');
                  setErrors({});
                  setServerError('');
                }}
              >
                Student Sign-Up
              </button>
            </div>

            {serverError && <div className={styles.modalError}>{serverError}</div>}

            <div className={styles.modalField}>
              <label htmlFor="username">Username</label>
              <input
                ref={usernameInputRef}
                id="username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="e.g. admin / faculty1 / student1"
                autoComplete="username"
              />
              {errors.username && <span className={styles.modalFieldErr}>{errors.username}</span>}
            </div>

            {mode === 'register' && (
              <>
                <div className={styles.modalField}>
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Diya Sharma"
                  />
                  {errors.fullName && <span className={styles.modalFieldErr}>{errors.fullName}</span>}
                </div>

                <div className={styles.modalField}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="diya@wipro.edu"
                  />
                  {errors.email && <span className={styles.modalFieldErr}>{errors.email}</span>}
                </div>
              </>
            )}

            <div className={styles.modalField}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
              {errors.password && <span className={styles.modalFieldErr}>{errors.password}</span>}
            </div>

            <button type="submit" className={styles.modalSubmit} disabled={submitting}>
              {submitting
                ? 'Authenticating...'
                : mode === 'login'
                ? 'Sign In with JWT'
                : 'Create Student Account'}
            </button>

            <div className={styles.demoBox}>
              <small>Quick-fill seeded RBAC accounts:</small>
              <div className={styles.demoActions}>
                <button
                  type="button"
                  className={styles.chip}
                  onClick={() => applyDemoUser('admin', 'Admin@123')}
                >
                  Admin
                </button>
                <button
                  type="button"
                  className={styles.chip}
                  onClick={() => applyDemoUser('faculty1', 'Faculty@123')}
                >
                  Faculty
                </button>
                <button
                  type="button"
                  className={styles.chip}
                  onClick={() => applyDemoUser('student1', 'Student@123')}
                >
                  Student
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
