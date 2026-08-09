import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const isMobile = window.matchMedia(
      '(max-width: 768px), (pointer: coarse)'
    ).matches;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isMobile || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      duration: 1,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}