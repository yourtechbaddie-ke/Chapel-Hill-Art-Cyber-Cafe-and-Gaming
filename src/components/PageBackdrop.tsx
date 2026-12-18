import React from 'react';
import { BUSINESS_CONFIG, PageId } from '../config/business';

interface PageBackdropProps {
  activePage: PageId;
}

type NonHomePageId = Exclude<PageId, 'home'>;

const COVER_IMAGE_CONFIG: Record<
  NonHomePageId,
  { animClass: string; baseOpacity: string }
> = {
  services: {
    animClass: 'animate-cover-circuit',
    baseOpacity: 'opacity-[0.28]',
  },
  pricing: {
    animClass: 'animate-cover-drift',
    baseOpacity: 'opacity-[0.24]',
  },
  gallery: {
    animClass: 'animate-cover-moon',
    baseOpacity: 'opacity-[0.27]',
  },
  reviews: {
    animClass: 'animate-cover-celestial',
    baseOpacity: 'opacity-[0.30]',
  },
  about: {
    animClass: 'animate-cover-harmonic',
    baseOpacity: 'opacity-[0.29]',
  },
  contact: {
    animClass: 'animate-cover-explorer',
    baseOpacity: 'opacity-[0.26]',
  },
};

/* Cute SVG Objects uniquely curated per page theme */
const CuteObjectsLayer: React.FC<{ page: NonHomePageId }> = ({ page }) => {
  if (page === 'services') {
    // Cute cyber chibis, floating microchips, pixel hearts & glowing pulse sparks
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Top-left cute smiling microchip */}
        <svg
          viewBox="0 0 64 64"
          className="absolute top-[14%] left-[4%] w-11 h-11 text-[#7DD3FC] animate-cute-bob opacity-70"
          style={{ animationDelay: '0s' }}
          fill="none"
        >
          <rect x="16" y="16" width="32" height="32" rx="7" fill="#0E5A6A" fillOpacity="0.45" stroke="currentColor" strokeWidth="2" />
          <path d="M22 10v6M32 10v6M42 10v6M22 48v6M32 48v6M42 48v6M10 22h6M10 32h6M10 42h6M48 22h6M48 32h6M48 42h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="26" cy="30" r="2.2" fill="#BAE6FD" />
          <circle cx="38" cy="30" r="2.2" fill="#BAE6FD" />
          <path d="M28 36c1.5 2 6.5 2 8 0" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Top-right floating chibi gamepad */}
        <svg
          viewBox="0 0 64 64"
          className="absolute top-[20%] right-[5%] w-12 h-12 text-[#7DD3FC] animate-cute-glide opacity-70"
          style={{ animationDelay: '1.1s' }}
          fill="none"
        >
          <rect x="10" y="20" width="44" height="24" rx="12" fill="#111216" fillOpacity="0.7" stroke="currentColor" strokeWidth="2" />
          <path d="M21 28v8M17 32h8" stroke="#BAE6FD" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="42" cy="29" r="2.1" fill="#7DD3FC" />
          <circle cx="46" cy="33" r="2.1" fill="#BAE6FD" />
        </svg>

        {/* Bottom-left glowing cyber diamond spark */}
        <svg
          viewBox="0 0 40 40"
          className="absolute bottom-[22%] left-[7%] w-8 h-8 text-[#BAE6FD] animate-cute-twinkle"
          style={{ animationDelay: '0.6s' }}
          fill="currentColor"
        >
          <path d="M20 2l4.2 13.8L38 20l-13.8 4.2L20 38l-4.2-13.8L2 20l13.8-4.2L20 2z" fillOpacity="0.75" />
        </svg>

        {/* Mid-right floating data wisps */}
        <div
          className="absolute bottom-[28%] right-[9%] w-3 h-3 rounded-full bg-[#7DD3FC]/70 shadow-[0_0_12px_#7DD3FC] animate-cute-wisp"
          style={{ animationDelay: '1.8s' }}
        />
        <div
          className="absolute top-[58%] left-[12%] w-2.5 h-2.5 rounded-full bg-[#BAE6FD]/65 shadow-[0_0_10px_#BAE6FD] animate-cute-wisp"
          style={{ animationDelay: '3.2s' }}
        />
      </div>
    );
  }

  if (page === 'pricing') {
    // Cute halftone stars, bubbly crescent moons & sparkling confetti badges
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Top-left cute sleepy crescent moon */}
        <svg
          viewBox="0 0 64 64"
          className="absolute top-[16%] left-[5%] w-11 h-11 text-[#BAE6FD] animate-cute-bob opacity-75"
          fill="none"
        >
          <path
            d="M41.5 42.5A17 17 0 0 1 21.5 22.5a17 17 0 0 1 3-9.6A18 18 0 1 0 51.1 39.5a17 17 0 0 1-9.6 3Z"
            fill="#0E5A6A"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="18" r="2" fill="#BAE6FD" />
        </svg>

        {/* Floating puffy 5-point chibi star */}
        <svg
          viewBox="0 0 64 64"
          className="absolute top-[22%] right-[6%] w-12 h-12 text-[#7DD3FC] animate-cute-bob opacity-75"
          style={{ animationDelay: '1.5s' }}
          fill="none"
        >
          <path
            d="M32 9l6.7 13.6 15 2.2-10.8 10.5 2.5 14.9L32 43.2l-13.4 7 2.5-14.9L10.3 24.8l15-2.2L32 9z"
            fill="#111216"
            fillOpacity="0.7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="30" r="1.8" fill="#BAE6FD" />
          <circle cx="36" cy="30" r="1.8" fill="#BAE6FD" />
          <path d="M29.5 34.5c1.2 1.4 3.8 1.4 5 0" stroke="#BAE6FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>

        {/* Twinkling four-point sparkles */}
        <svg
          viewBox="0 0 36 36"
          className="absolute bottom-[25%] left-[8%] w-7 h-7 text-white animate-cute-twinkle"
          style={{ animationDelay: '0.4s' }}
          fill="currentColor"
        >
          <path d="M18 2l3 13 13 3-13 3-3 13-3-13-13-3 13-3 3-13z" fillOpacity="0.7" />
        </svg>
        <svg
          viewBox="0 0 36 36"
          className="absolute bottom-[18%] right-[9%] w-6 h-6 text-[#7DD3FC] animate-cute-twinkle"
          style={{ animationDelay: '2.1s' }}
          fill="currentColor"
        >
          <path d="M18 3l2.6 12.4L33 18l-12.4 2.6L18 33l-2.6-12.4L3 18l12.4-2.6L18 3z" fillOpacity="0.8" />
        </svg>
      </div>
    );
  }

  if (page === 'gallery') {
    // Cute drifting sakura cherry-blossom petals + glowing lantern wisps
    const petals = [
      { left: '8%', delay: '0s', duration: '12s', size: 'w-5 h-5' },
      { left: '22%', delay: '3.2s', duration: '14s', size: 'w-4 h-4' },
      { left: '46%', delay: '6.1s', duration: '15s', size: 'w-5 h-5' },
      { left: '72%', delay: '1.8s', duration: '13s', size: 'w-4 h-4' },
      { left: '89%', delay: '4.5s', duration: '11.5s', size: 'w-6 h-6' },
      { left: '93%', delay: '8.2s', duration: '14.5s', size: 'w-4 h-4' },
    ];

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {petals.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 32 32"
            className={`absolute top-0 ${petal.size} text-pink-300/80 animate-cute-petal`}
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
            fill="currentColor"
          >
            <path d="M16 4c4.5 2.4 9 7.8 8.2 13.8C23.5 23 19.6 26.8 16 28c-3.6-1.2-7.5-5-8.2-10.2C7 11.8 11.5 6.4 16 4zm0 20.5c1.1-2.1 1.6-4.4 1.6-6.9 0-2.1-.6-4.2-1.6-6-1 1.8-1.6 3.9-1.6 6 0 2.5.5 4.8 1.6 6.9z" />
          </svg>
        ))}

        {/* Cute glowing blossom moon-lantern wisp */}
        <svg
          viewBox="0 0 48 64"
          className="absolute bottom-[18%] right-[6%] w-10 h-12 text-fuchsia-200 animate-cute-bob opacity-75"
          fill="none"
        >
          <line x1="24" y1="6" x2="24" y2="14" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
          <rect x="12" y="14" width="24" height="30" rx="11" fill="#F472B6" fillOpacity="0.24" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />
          <line x1="14" y1="34" x2="34" y2="34" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />
          <path d="M24 44v8" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (page === 'reviews') {
    // Cute puffy night clouds, twinkling smiling stars & warm heart-sparkles
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Top-left cute puffy cloud */}
        <svg
          viewBox="0 0 80 50"
          className="absolute top-[15%] left-[4%] w-16 h-11 text-[#E4E4E7] animate-cute-glide opacity-65"
          fill="none"
        >
          <path
            d="M22 38h36a10 10 0 0 0 2-19.8A15 15 0 0 0 31 14a12 12 0 0 0-12 11A9 9 0 0 0 22 38z"
            fill="#191B22"
            fillOpacity="0.75"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="35" cy="27" r="1.5" fill="#7DD3FC" />
          <circle cx="45" cy="27" r="1.5" fill="#7DD3FC" />
          <path d="M38 30.5c1 1 3 1 4 0" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>

        {/* Top-right cute twinkling review heart-star */}
        <svg
          viewBox="0 0 48 48"
          className="absolute top-[22%] right-[6%] w-10 h-10 text-[#7DD3FC] animate-cute-bob opacity-80"
          style={{ animationDelay: '0.8s' }}
          fill="none"
        >
          <path
            d="M24 39s-12-7.5-12-16.5A6.8 6.8 0 0 1 24 18a6.8 6.8 0 0 1 12 4.5C36 31.5 24 39 24 39z"
            fill="#0E5A6A"
            fillOpacity="0.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        {/* Twinkling constellations */}
        <svg
          viewBox="0 0 32 32"
          className="absolute bottom-[28%] left-[7%] w-6 h-6 text-[#BAE6FD] animate-cute-twinkle"
          fill="currentColor"
        >
          <path d="M16 2l2.6 11.4L30 16l-11.4 2.6L16 30l-2.6-11.4L2 16l11.4-2.6L16 2z" />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute bottom-[19%] right-[10%] w-7 h-7 text-white animate-cute-twinkle"
          style={{ animationDelay: '1.9s' }}
          fill="currentColor"
        >
          <path d="M16 2l2.6 11.4L30 16l-11.4 2.6L16 30l-2.6-11.4L2 16l11.4-2.6L16 2z" fillOpacity="0.7" />
        </svg>
      </div>
    );
  }

  if (page === 'about') {
    // Cute floating origami paper planes, wireframe hearts & glowing community orbs
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Top-left cute paper plane gliding */}
        <svg
          viewBox="0 0 64 64"
          className="absolute top-[16%] left-[5%] w-11 h-11 text-[#BAE6FD] animate-cute-glide opacity-75"
          fill="none"
        >
          <path
            d="M54 12L10 29l17 6 8 17 19-40z"
            fill="#0E5A6A"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M54 12L27 35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>

        {/* Bottom-right cute geometric origami heart */}
        <svg
          viewBox="0 0 56 56"
          className="absolute bottom-[22%] right-[6%] w-10 h-10 text-[#7DD3FC] animate-cute-bob opacity-75"
          style={{ animationDelay: '1.2s' }}
          fill="none"
        >
          <path
            d="M28 45L10 26 18 13l10 8 10-8 8 13-18 19z"
            fill="#0E5A6A"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M28 21v24M10 26h36" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>

        {/* Gentle rising community firefly sparks */}
        <div
          className="absolute top-[60%] left-[8%] w-3 h-3 rounded-full bg-[#7DD3FC]/80 shadow-[0_0_12px_#7DD3FC] animate-cute-wisp"
          style={{ animationDelay: '0.5s' }}
        />
        <div
          className="absolute top-[30%] right-[8%] w-2.5 h-2.5 rounded-full bg-[#BAE6FD]/80 shadow-[0_0_12px_#BAE6FD] animate-cute-wisp"
          style={{ animationDelay: '2.7s' }}
        />
      </div>
    );
  }

  // 'contact': Cute compass needle, tiny paper boat & bobbing location pin
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Top-left cute miniature compass */}
      <svg
        viewBox="0 0 64 64"
        className="absolute top-[15%] left-[5%] w-12 h-12 text-[#7DD3FC] animate-cute-bob opacity-75"
        fill="none"
      >
        <circle cx="32" cy="32" r="20" fill="#0E5A6A" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
        <path d="M32 16l5 16-5 16-5-16 5-16z" fill="#BAE6FD" fillOpacity="0.7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="2.5" fill="#09090B" />
      </svg>

      {/* Top-right cute bobbing map pin with friendly heart */}
      <svg
        viewBox="0 0 56 64"
        className="absolute top-[22%] right-[6%] w-10 h-11 text-[#BAE6FD] animate-cute-glide opacity-75"
        style={{ animationDelay: '1.3s' }}
        fill="none"
      >
        <path
          d="M28 54s16-14.5 16-28A16 16 0 1 0 12 26c0 13.5 16 28 16 28z"
          fill="#0E5A6A"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="28" cy="25" r="5" fill="#7DD3FC" />
      </svg>

      {/* Bottom-left cute paper sailboat gliding along the chart */}
      <svg
        viewBox="0 0 64 52"
        className="absolute bottom-[20%] left-[7%] w-12 h-10 text-[#7DD3FC] animate-cute-bob opacity-70"
        style={{ animationDelay: '2.4s' }}
        fill="none"
      >
        <path
          d="M10 34h44l-7 10H17l-7-10z"
          fill="#0E5A6A"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M31 10v24M31 11l14 19H31" fill="#BAE6FD" fillOpacity="0.28" stroke="#BAE6FD" strokeWidth="2" strokeLinejoin="round" />
      </svg>

      {/* Compass sparkle */}
      <svg
        viewBox="0 0 36 36"
        className="absolute bottom-[26%] right-[8%] w-7 h-7 text-[#7DD3FC] animate-cute-twinkle"
        style={{ animationDelay: '0.9s' }}
        fill="currentColor"
      >
        <path d="M18 2l3 13 13 3-13 3-3 13-3-13-13-3 13-3 3-13z" />
      </svg>
    </div>
  );
};

export const PageBackdrop: React.FC<PageBackdropProps> = ({ activePage }) => {
  if (activePage === 'home') {
    return null;
  }

  const coverSrc = BUSINESS_CONFIG.pageCovers[activePage];
  const { animClass, baseOpacity } = COVER_IMAGE_CONFIG[activePage];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#09090B]"
    >
      <img
        key={coverSrc}
        src={coverSrc}
        alt=""
        decoding="async"
        className={`w-full h-full object-cover object-center select-none will-change-transform ${baseOpacity} ${animClass}`}
      />

      {/* Curated floating cute objects matched to each page's background cover */}
      <CuteObjectsLayer page={activePage} />

      {/* Balanced dark obsidian vignette so foreground copy remains razor-sharp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/35 to-[#09090B]/85" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 35%, transparent 28%, rgba(9, 9, 11, 0.72) 100%)',
        }}
      />
    </div>
  );
};
