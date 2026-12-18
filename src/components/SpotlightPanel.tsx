import React, { useRef } from 'react';

interface SpotlightPanelProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Interactive 3D magnetic tilt & pointer-tracking spotlight surface
 * creating dynamic spatial movement and an ice-blue specular sheen.
 */
export const SpotlightPanel: React.FC<SpotlightPanelProps> = ({
  children,
  className = '',
  id,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    el.style.setProperty('--mx', `${xPct.toFixed(1)}%`);
    el.style.setProperty('--my', `${yPct.toFixed(1)}%`);

    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const rotateY = ((xPct - 50) / 50) * 4.5;
      const rotateX = -((yPct - 50) / 50) * 4.5;
      el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-surface will-change-transform transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
};
