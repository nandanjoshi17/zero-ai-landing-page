import { useEffect, useRef } from 'react';

export function use3DTilt<T extends HTMLElement>(tiltConfig = { max: 10, perspective: 1000, scale: 1.02 }) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let rafId: number;

    const handleMouseEnter = () => {
      element.style.transition = 'none';
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -tiltConfig.max;
      const rotateY = ((x - centerX) / centerX) * tiltConfig.max;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        element.style.transform = `perspective(${tiltConfig.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${tiltConfig.scale})`;
      });
    };

    const handleMouseLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      element.style.transition = 'transform 0.4s ease-out';
      rafId = requestAnimationFrame(() => {
        element.style.transform = `perspective(${tiltConfig.perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    // Initial setting so we don't jump when mouse leaves before entering
    element.style.transition = 'transform 0.4s ease-out';

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [tiltConfig.max, tiltConfig.perspective, tiltConfig.scale]);

  return ref;
}
