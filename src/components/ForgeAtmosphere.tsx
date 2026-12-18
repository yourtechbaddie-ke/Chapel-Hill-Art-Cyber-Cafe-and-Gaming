import React, { useEffect, useRef } from 'react';

/**
 * Interactive pointer-parallax & kinetic vector field featuring:
 * - Counter-rotating gyroscopic target rings
 * - Racing horizontal & diagonal ice-blue light streaks
 * - Continuously drifting diamond nodes & coordinate crosshairs
 */
export const ForgeAtmosphere: React.FC<{ variant?: 'hero' | 'studio' }> = ({
  variant = 'hero',
}) => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = parallaxRef.current;
      if (!el) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 26;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      el.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Breathing Deep Teal & Ice Blue ambient light fields */}
      <div
        className={`animate-glow-breath absolute -top-44 left-1/4 w-[560px] h-[560px] rounded-full blur-[150px] ${
          variant === 'hero' ? 'bg-[#0E5A6A]/45' : 'bg-[#137A8C]/35'
        }`}
      />
      <div className="animate-float-delayed absolute -bottom-36 right-12 w-[440px] h-[440px] rounded-full bg-[#7DD3FC]/16 blur-[130px]" />

      {/* Racing Kinetic Light Streaks gliding across the viewport */}
      <div className="animate-streak-x absolute top-[22%] left-0 w-72 h-[2px] bg-gradient-to-r from-transparent via-[#7DD3FC]/80 to-transparent shadow-[0_0_12px_rgba(125,211,252,0.7)]" />
      <div className="animate-streak-x-delayed absolute top-[68%] left-0 w-96 h-[1.5px] bg-gradient-to-r from-transparent via-[#BAE6FD]/65 to-transparent" />
      <div className="animate-streak-diagonal absolute top-[45%] left-0 w-80 h-[2px] bg-gradient-to-r from-transparent via-[#137A8C]/85 to-[#7DD3FC]/80" />

      {/* Continuously drifting geometric particles & tactical reticles */}
      <div className="animate-drift-a absolute top-[18%] left-[12%] w-3 h-3 rotate-45 border border-[#7DD3FC]/75" />
      <div className="animate-drift-b absolute top-[54%] right-[22%] w-2.5 h-2.5 rotate-45 bg-[#7DD3FC]/55" />
      <div className="animate-drift-c absolute bottom-[22%] left-[38%] w-4 h-4 border border-[#137A8C]/80 rounded-sm rotate-12" />
      <div className="animate-drift-b absolute top-[28%] right-[10%] w-2 h-2 bg-[#BAE6FD]/70 rounded-full" />

      {/* Pointer-parallax SVG Tactical Gyro & Geometric Orbit Layer */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 transition-transform duration-300 ease-out"
      >
        <svg
          className="absolute right-0 top-0 h-full w-full opacity-[0.34]"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="forge-ice-line"
              x1="0"
              y1="0"
              x2="1440"
              y2="720"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#137A8C" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#09090B" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <path
            d="M-60 620L460 320L860 320L1500 80"
            stroke="url(#forge-ice-line)"
            strokeWidth="1.2"
          />
          <path
            d="M120 710L620 420L1020 420L1500 180"
            stroke="url(#forge-ice-line)"
            strokeWidth="0.9"
          />

          {/* Outer Gyroscopic Hex & Arc Rotating Clockwise */}
          <g className="animate-orbit-slow" style={{ transformOrigin: '1160px 260px' }}>
            <polygon
              points="1160,80 1320,170 1320,350 1160,440 1000,350 1000,170"
              stroke="url(#forge-ice-line)"
              strokeWidth="1.2"
            />
            <circle
              cx="1160"
              cy="260"
              r="142"
              stroke="#7DD3FC"
              strokeOpacity="0.48"
              strokeDasharray="10 14"
              strokeWidth="1.4"
            />
          </g>

          {/* Inner Tactical Reticle Counter-Rotating Counter-Clockwise */}
          <g className="animate-orbit-reverse" style={{ transformOrigin: '1160px 260px' }}>
            <circle
              cx="1160"
              cy="260"
              r="94"
              stroke="#BAE6FD"
              strokeOpacity="0.55"
              strokeDasharray="4 8"
              strokeWidth="1.3"
            />
            <polygon
              points="1160,185 1225,260 1160,335 1095,260"
              stroke="#7DD3FC"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
