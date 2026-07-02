'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // 5. SCROLL REVEAL
    const els = document.querySelectorAll('.reveal');
    let obs;
    if (els.length) {
      if ('IntersectionObserver' in window) {
        obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        els.forEach((el) => obs.observe(el));
      } else {
        els.forEach((el) => el.classList.add('visible'));
      }
    }

    // 6. SMOOTH ANCHOR SCROLL
    const anchorHandlers = [];
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const handler = (e) => {
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const offset = 88;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      };
      a.addEventListener('click', handler);
      anchorHandlers.push([a, handler]);
    });

    // 7. COUNTER ANIMATION
    const counters = document.querySelectorAll('[data-count]');
    let cObs;
    if (counters.length) {
      cObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            const target = parseFloat(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const duration = 1800;
            const start = performance.now();
            const update = (now) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = (target * eased).toFixed(el.dataset.decimals || 0) + suffix;
              if (progress < 1) requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
            cObs.unobserve(el);
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((c) => cObs.observe(c));
    }

    return () => {
      if (obs) obs.disconnect();
      if (cObs) cObs.disconnect();
      anchorHandlers.forEach(([a, h]) => a.removeEventListener('click', h));
    };
  }, [pathname]);

  return null;
}
