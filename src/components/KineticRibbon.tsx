import React from 'react';

const ROW_TOP = [
  'PlayStation 5',
  'Call of Duty: Modern Warfare',
  'Grand Theft Auto V',
  'Car Driving Simulation',
  'Virtual Reality',
  'Multiplayer Tournaments',
];

const ROW_BOTTOM = [
  '44+ Cyber & Print Services',
  'Graphic Design Studio',
  'Large-Format Colour Print',
  'eCitizen & KRA Portal Support',
  'CV & Document Studio',
  'Tani Park · Katani, Machakos',
];

/**
 * Dual-track opposing kinetic ticker band with spinning geometric diamond vectors.
 */
export const KineticRibbon: React.FC = () => {
  return (
    <div
      aria-label="Core Services & Gaming Highlights"
      className="relative overflow-hidden border-y border-[#0E5A6A]/55 bg-[#09090B] py-4 select-none"
    >
      {/* Subtle center ambient band glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#0E5A6A]/18 to-[#09090B]"
      />

      <div className="relative space-y-2.5">
        {/* Track 1: Gliding Left */}
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4">
              {ROW_TOP.map((label) => (
                <span
                  key={`top-${dup}-${label}`}
                  className="inline-flex items-center gap-4 font-display text-sm sm:text-base font-bold tracking-wide text-white whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 rotate-45 border border-[#7DD3FC] bg-[#0E5A6A] animate-spin-diamond"
                  />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Track 2: Gliding Right */}
        <div className="flex w-max animate-marquee-reverse">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4">
              {ROW_BOTTOM.map((label) => (
                <span
                  key={`bot-${dup}-${label}`}
                  className="inline-flex items-center gap-4 font-mono text-xs sm:text-sm text-[#7DD3FC] tracking-wide whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 bg-[#7DD3FC]"
                  />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
