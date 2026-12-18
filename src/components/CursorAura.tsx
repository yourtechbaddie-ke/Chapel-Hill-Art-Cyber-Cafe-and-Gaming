import React, { useEffect, useRef } from 'react';

/**
 * Silky desktop-only ambient pointer illumination pool creating responsive studio lighting
 * across dark anodized obsidian surfaces.
 */
export const CursorAura: React.FC = () => {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const el = auraRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${(currentX - 260).toFixed(1)}px, ${(
        currentY - 260
      ).toFixed(1)}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="hidden lg:block pointer-events-none fixed top-0 left-0 w-[520px] h-[520px] rounded-full z-[1] mix-blend-screen opacity-75"
      style={{
        background:
          'radial-gradient(circle, rgba(125, 211, 252, 0.085) 0%, rgba(14, 90, 106, 0.05) 38%, transparent 70%)',
      }}
    />
  );
};
