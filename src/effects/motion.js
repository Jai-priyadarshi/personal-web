import { useEffect, useRef, useState } from 'react';

/**
 * Should we run cursor-driven / animated effects at all?
 *
 * Two ways the answer is no:
 *  - the visitor asked for reduced motion
 *  - the pointer is coarse (touch), where there is no cursor to track and a
 *    permanent render loop just burns battery for nothing
 *
 * Everything in this file and in ParticlePortrait is gated on this, so the
 * whole 3D layer collapses to the plain static design when it returns false.
 */
export function useMotionEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    const update = () => setEnabled(!reduce.matches && !coarse.matches);
    update();
    reduce.addEventListener('change', update);
    coarse.addEventListener('change', update);
    return () => {
      reduce.removeEventListener('change', update);
      coarse.removeEventListener('change', update);
    };
  }, []);

  return enabled;
}

/**
 * Publishes the cursor position as two CSS custom properties (--px, --py), each
 * eased toward the real cursor and normalised to roughly [-1, 1] across the
 * element. Children then position themselves in pure CSS:
 *
 *   transform: translate3d(calc(var(--px) * -14px), ...)
 *
 * Deliberately never calls setState — a parallax that re-rendered React on every
 * frame would be far more expensive than the effect is worth.
 */
export function usePointerVars(enabled, { ease = 0.075 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const recentre = () => { target.x = 0; target.y = 0; };

    const tick = () => {
      cur.x += (target.x - cur.x) * ease;
      cur.y += (target.y - cur.y) * ease;
      el.style.setProperty('--px', cur.x.toFixed(4));
      el.style.setProperty('--py', cur.y.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('blur', recentre);
    document.addEventListener('pointerleave', recentre);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('blur', recentre);
      document.removeEventListener('pointerleave', recentre);
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    };
  }, [enabled, ease]);

  return ref;
}

/**
 * Card tilt. The rAF loop only runs while the pointer is over the card (plus a
 * short settle once it leaves) rather than permanently — with a dozen cards on
 * the page, a dozen always-on loops would be a real cost for an effect nobody
 * is looking at.
 */
export function useTilt(enabled, { max = 7, ease = 0.12 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let running = false;

    const apply = () => {
      el.style.transform =
        `perspective(900px) rotateX(${cur.x.toFixed(2)}deg) rotateY(${cur.y.toFixed(2)}deg)`;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * ease;
      cur.y += (target.y - cur.y) * ease;
      apply();
      // settled and pointing at rest → stop burning frames
      const settled = Math.abs(target.x - cur.x) < 0.01 && Math.abs(target.y - cur.y) < 0.01;
      if (settled && target.x === 0 && target.y === 0) {
        running = false;
        el.style.transform = '';
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientY - r.top) / r.height - 0.5) * -2 * max;
      target.y = ((e.clientX - r.left) / r.width - 0.5) * 2 * max;
      start();
    };
    const onLeave = () => { target.x = 0; target.y = 0; start(); };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
    };
  }, [enabled, max, ease]);

  return ref;
}

/**
 * Adds `is-in` to every [data-reveal] element as it scrolls into view. One
 * observer for the whole page rather than a hook per section.
 */
export function useRevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          io.unobserve(en.target);   // reveal once, then stop watching
        });
      },
      // Deliberately forgiving: a hair of intersection is enough, and elements
      // start revealing slightly before they enter. Content that is hidden at
      // opacity:0 must never be able to *stay* hidden.
      { rootMargin: '120px 0px -8% 0px', threshold: 0.01 },
    );

    els.forEach((e) => io.observe(e));

    // Backstop. If anything is still hidden but has already been scrolled past
    // — a missed callback, a layout shift, a browser quirk — show it rather
    // than leave a blank section on the page.
    const sweep = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', sweep, { passive: true });
    const t = setTimeout(sweep, 2500);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', sweep);
      clearTimeout(t);
    };
  }, []);
}
