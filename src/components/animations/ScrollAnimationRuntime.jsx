'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/animations/gsap.js';

export default function ScrollAnimationRuntime() {
  const pathname = usePathname();
  const [motionSettings, setMotionSettings] = useState({ reduced: true, desktop: false });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopLayout = window.matchMedia('(min-width: 768px)');
    const updateSettings = () => setMotionSettings({
      reduced: reducedMotion.matches,
      desktop: desktopLayout.matches,
    });

    updateSettings();
    reducedMotion.addEventListener('change', updateSettings);
    desktopLayout.addEventListener('change', updateSettings);

    return () => {
      reducedMotion.removeEventListener('change', updateSettings);
      desktopLayout.removeEventListener('change', updateSettings);
    };
  }, []);

  useGSAP((_, contextSafe) => {
    if (motionSettings.reduced) return undefined;

    gsap.utils.toArray('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'visibility',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      });
    });

    gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]');
      if (!items.length) return;

      gsap.fromTo(items, { autoAlpha: 0, y: 22 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'visibility',
        scrollTrigger: { trigger: group, start: 'top 88%', once: true },
      });
    });

    gsap.utils.toArray('[data-text-reveal]').forEach((element) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 20 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    });

    const carousel = document.querySelector('#heroCarousel');
    const animateActiveSlide = contextSafe(() => {
      const activeSlide = carousel?.querySelector('.carousel-item.active');
      if (!activeSlide) return;

      const image = activeSlide.querySelector('img');
      const captionItems = activeSlide.querySelectorAll('[data-hero-text]');
      if (image) {
        gsap.killTweensOf(image);
        gsap.fromTo(image, { scale: 1.045 }, {
          scale: 1,
          duration: 1.6,
          ease: 'power2.out',
          overwrite: true,
        });
      }
      if (captionItems.length) {
        gsap.killTweensOf(captionItems);
        gsap.fromTo(captionItems, { autoAlpha: 0, y: 22 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.13,
          overwrite: true,
        });
      }
    });

    if (carousel) {
      carousel.addEventListener('slid.bs.carousel', animateActiveSlide);
      animateActiveSlide();
    }

    if (motionSettings.desktop) {
      gsap.utils.toArray('[data-parallax]').forEach((image) => {
        gsap.to(image, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: image.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });

      gsap.utils.toArray('#heroCarousel .carousel-item img').forEach((image) => {
        gsap.to(image, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '#heroCarousel',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshFrame);
      carousel?.removeEventListener('slid.bs.carousel', animateActiveSlide);
    };
  }, { dependencies: [pathname, motionSettings], revertOnUpdate: true });

  return null;
}
