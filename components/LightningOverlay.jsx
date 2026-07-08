'use client';

import { useEffect, useRef } from 'react';

const branches = [
  { top: '22%', left: '52%', width: '80px', height: '2px', angle: '35deg', delay: '0.25s' },
  { top: '38%', left: '47%', width: '60px', height: '2px', angle: '-28deg', delay: '0.3s' },
  { top: '55%', left: '52%', width: '95px', height: '2px', angle: '42deg', delay: '0.28s' },
  { top: '68%', left: '48%', width: '55px', height: '2px', angle: '-35deg', delay: '0.32s' },
];

export default function LightningOverlay() {
  const ref = useRef(null);

  useEffect(() => {
    // Respect users who prefer reduced motion — skip the intro animation entirely.
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    // Only run once per session — matches original sessionStorage gate
    if (sessionStorage.getItem('aluminairy_lightning_shown')) return;
    sessionStorage.setItem('aluminairy_lightning_shown', '1');

    const overlay = ref.current;
    if (!overlay) return;

    const bolt = document.createElement('div');
    bolt.className = 'lb';
    overlay.appendChild(bolt);

    const flash = document.createElement('div');
    flash.className = 'lf';
    overlay.appendChild(flash);

    branches.forEach((b) => {
      const br = document.createElement('div');
      br.className = 'lbr';
      br.style.cssText = `top:${b.top};left:${b.left};width:${b.width};height:${b.height};transform:rotate(${b.angle});animation-delay:${b.delay}`;
      overlay.appendChild(br);
    });

    const t = setTimeout(() => {
      overlay.style.transition = 'opacity 0.3s ease';
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.innerHTML = '';
      }, 300);
    }, 2200);

    return () => clearTimeout(t);
  }, []);

  return <div id="lightning-overlay" aria-hidden="true" ref={ref} />;
}
