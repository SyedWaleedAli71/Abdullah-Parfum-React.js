'use client';

import { useEffect } from 'react';

export default function BootstrapScripts() {
  useEffect(() => {
    let active = true;
    let cleanupCarousel = () => {};

    import('bootstrap').then(({ Carousel }) => {
      if (!active) return;

      const element = document.querySelector('#heroCarousel');
      if (!element) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const carousel = Carousel.getOrCreateInstance(element, { interval: 5000 });
      const syncAutoplay = () => {
        if (reducedMotion.matches) carousel.pause();
        else carousel.cycle();
      };

      syncAutoplay();
      reducedMotion.addEventListener('change', syncAutoplay);
      cleanupCarousel = () => {
        reducedMotion.removeEventListener('change', syncAutoplay);
        carousel.dispose();
      };
    });

    return () => {
      active = false;
      cleanupCarousel();
    };
  }, []);

  return null;
}
