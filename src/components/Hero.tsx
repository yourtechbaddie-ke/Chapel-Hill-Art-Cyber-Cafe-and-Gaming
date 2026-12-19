import React from 'react';
import { ArrowRight, Gamepad2, Layers } from 'lucide-react';
import { BUSINESS_CONFIG, PageId, ServiceDivision } from '../config/business';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';
import { ForgeAtmosphere } from './ForgeAtmosphere';
import { SpotlightPanel } from './SpotlightPanel';

interface HeroProps {
  onNavigate: (page: PageId, division?: ServiceDivision) => void;
}

const TICKER_ITEMS = [
  'PlayStation 5',
  'Call of Duty: Modern Warfare',
  'Grand Theft Auto V',
  'Car Driving Simulation',
  'Virtual Reality',
  '44+ Cyber & Print Services',
  'Graphic Design Studio',
  'Katani, Machakos',
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden forge-hero-gradient forge-grid-bg border-b border-[#2A2D37]">
      {/* Translucent Hero Background Image Behind Top-Section Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full h-[460px] sm:h-[500px] lg:h-auto lg:bottom-[44px] lg:w-[68%] overflow-hidden select-none"
      >
        <img
          src={BUSINESS_CONFIG.assets.heroCyberEye}
          alt=""
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55 mix-blend-screen animate-eye-breath"
        />
        {/* Soft edge fades to blend seamlessly into obsidian void without covering the eye */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#09090B]/20 via-transparent to-[#09090B]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/15 via-transparent to-[#09090B]" />
      </div>

      <ForgeAtmosphere variant="hero" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between animate-forge-rise">
            <div>
              <p className="text-xs sm:text-sm font-mono text-[#7DD3FC] tracking-wide mb-5 drop-shadow-[0_2px_10px_rgba(9,9,11,0.95)]">
                {BUSINESS_CONFIG.name} · Tani Park, Shop No. 1, Katani
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight text-white leading-[1.04] text-balance max-w-2xl drop-shadow-[0_3px_18px_rgba(9,9,11,0.95)]">
                Your World. Your Way.{' '}
                <span className="bg-gradient-to-r from-[#7DD3FC] via-[#BAE6FD] to-[#137A8C] bg-clip-text text-transparent">
                  Your Digital Playground.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#E4E4E7] leading-relaxed max-w-xl drop-shadow-[0_2px_14px_rgba(9,9,11,0.98)]">
                From everyday digital solutions and creative services to immersive gaming experiences, Chapel Hill brings technology, creativity, and entertainment together under one roof.
              </p>

              {/* Primary calls to action */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'gaming')}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/55 sheen-hover luxury-bezel forge-shadow transition-all active:scale-[0.98] min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Gamepad2 className="w-4 h-4 shrink-0 text-[#BAE6FD] transition-transform duration-300 group-hover:rotate-[-8deg]" aria-hidden="true" />
                  <span>Explore Gaming</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#BAE6FD] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg bg-[#111216]/90 hover:bg-[#191B22] text-[#E4E4E7] hover:text-[#7DD3FC] border border-[#2A2D37] hover:border-[#7DD3FC]/55 transition-all active:scale-[0.98] min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Layers className="w-4 h-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                  <span>All Services</span>
                </button>

                <WhatsAppButton
                  message={BUSINESS_CONFIG.whatsappPresets.general}
                  label="Chat With Us"
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>

            {/* Clean unboxed metadata ribbon */}
            <div className="mt-8 pt-5 border-t border-[#2A2D37]/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#E4E4E7]/90 drop-shadow-[0_1px_10px_rgba(9,9,11,0.95)]">
              <span className="text-[#7DD3FC] font-medium">{BUSINESS_CONFIG.tagline}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Mon–Sat 8:00 AM – 8:00 PM</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Sun 2:00 PM – 8:00 PM</span>
            </div>
          </div>

          {/* Right Staggered Chamfered Photography Mosaic with Float, Conic Titanium Rim & Spotlight */}
          <div className="lg:col-span-5 flex flex-col gap-4 animate-forge-rise-delayed">
            <div className="animate-float-slow h-[260px] sm:h-[300px] lg:h-[320px] chamfer-card luxury-conic-frame">
              <SpotlightPanel className="relative w-full h-full chamfer-card overflow-hidden bg-[#111216] group ice-scan-line corner-brackets">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.heroDesk}
                  alt="Minimalist dark architectural workstation with ultrawide screen, studio monitors, and controller"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_46%] transition-transform duration-700 group-hover:scale-[1.04]"
                  containerClassName="w-full h-full"
                  eager
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/20 to-transparent"
                />
                <div className="z-10 absolute bottom-0 inset-x-0 px-5 py-3.5 sm:px-6 sm:py-4 bg-[#09090B]/75 backdrop-blur-md border-t border-[#7DD3FC]/20">
                  <p className="text-xs font-mono text-[#7DD3FC] mb-1">
                    {BUSINESS_CONFIG.campaignHeadline}
                  </p>
                  <p className="text-sm text-[#E4E4E7] leading-snug">
                    High-speed cyber stations, print studio, and console &amp; VR gaming in Katani.
                  </p>
                </div>
              </SpotlightPanel>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="animate-float-sideways relative h-36 rounded-xl overflow-hidden border border-[#2A2D37] hover:border-[#7DD3FC]/65 bg-[#111216] luxury-bezel group transition-all duration-300">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.codModernWarfare}
                  alt="Call of Duty Modern Warfare artwork featuring Captain Price"
                  className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-105"
                  containerClassName="w-full h-full"
                  eager
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/25 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 text-xs font-display font-semibold text-white group-hover:text-[#BAE6FD] transition-colors">
                  Call of Duty
                </span>
              </div>

              <div className="animate-float-delayed relative h-36 rounded-xl overflow-hidden border border-[#2A2D37] hover:border-[#7DD3FC]/65 bg-[#111216] luxury-bezel group transition-all duration-300">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.ps5DualSense}
                  alt="PlayStation 5 DualSense controllers ready for console gaming"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  containerClassName="w-full h-full"
                  eager
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/25 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 text-xs font-display font-semibold text-white group-hover:text-[#BAE6FD] transition-colors">
                  PS5 &amp; Console Play
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Marquee Ticker */}
      <div className="relative z-10 border-t border-[#2A2D37] bg-[#111216]/92 py-3 overflow-hidden select-none">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4">
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-4 text-xs font-mono text-[#A1A1AA] whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 rotate-45 bg-[#7DD3FC] animate-spin-diamond"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
