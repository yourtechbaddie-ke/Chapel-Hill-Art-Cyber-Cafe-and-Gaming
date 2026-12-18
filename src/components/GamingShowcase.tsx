import React, { useState } from 'react';
import { Users, Clock } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  GAMING_EXPERIENCES,
  SOCIAL_GAMING_OFFERINGS,
  EDITABLE_GAMING_PACKAGES,
} from '../config/business';
import { GamingExperienceCard } from './GamingExperienceCard';
import { GamingBookingForm } from './GamingBookingForm';
import { TournamentsHub } from './TournamentsHub';
import { WhatsAppButton } from './WhatsAppButton';
import { SmartImage } from './SmartImage';
import { RevealBlock } from './RevealBlock';

export const GamingShowcase: React.FC = () => {
  const [selectedBookingExp, setSelectedBookingExp] = useState<string>('PS5');

  const handleSelectForBooking = (name: string) => {
    setSelectedBookingExp(name);
    const el = document.getElementById('gaming-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="gaming-division"
      className="relative py-14 lg:py-20 bg-[#09090B]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Gaming Arena Intro */}
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#2A2D37]">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
              Division 03 · Gaming Lounge · Katani, Machakos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
              Step Into The Experience.
            </h2>
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
              From console battles and tactical Modern Warfare squads to car driving simulation and Virtual Reality, discover a different way to play at Chapel Hill.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href="#gaming-inquiry-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all active:scale-[0.98] min-h-[48px]"
              >
                <span>Request a Gaming Session</span>
              </a>
              <WhatsAppButton
                message={BUSINESS_CONFIG.whatsappPresets.ps5}
                label="Ask Availability on WhatsApp"
                variant="outline"
                size="lg"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="animate-float-slow ice-scan-line rounded-2xl overflow-hidden border border-[#0E5A6A]/60 h-56 sm:h-64 bg-[#09090B] forge-shadow group">
              <SmartImage
                src={BUSINESS_CONFIG.assets.codModernWarfare}
                alt="Call of Duty Modern Warfare promotional key art featuring Captain Price"
                className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="animate-float-sideways rounded-2xl overflow-hidden border border-[#2A2D37] h-56 sm:h-64 bg-[#09090B] forge-shadow group">
              <SmartImage
                src={BUSINESS_CONFIG.assets.xboxControllers}
                alt="Wireless gaming controllers ready for multiplayer play"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </RevealBlock>

        {/* 5 Core Gaming Experiences + GTA VI Coming Soon */}
        <RevealBlock className="space-y-8">
          <div>
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
              Featured Experiences
            </p>
            <h3 className="font-display text-3xl font-bold text-white tracking-tight">
              Five Ways to Play at Chapel Hill
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {GAMING_EXPERIENCES.map((exp, idx) => (
              <div key={exp.id} className={idx === 0 ? 'lg:col-span-2' : ''}>
                <GamingExperienceCard
                  experience={exp}
                  featured={idx === 0}
                  onSelectForBooking={handleSelectForBooking}
                />
              </div>
            ))}

            {/* GTA VI — Coming Soon */}
            <article className="lg:col-span-2 rounded-2xl overflow-hidden glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/65 lg:grid lg:grid-cols-12 ice-scan-line">
              <div className="relative overflow-hidden lg:col-span-7 min-h-[260px] lg:min-h-[340px] group">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.gtaPoster}
                  alt="Grand Theft Auto VI promotional sunset poster artwork — Coming Soon to Chapel Hill Art Cyber Cafe & Gaming"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111216] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#111216]/90"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#7DD3FC]">
                    Coming Soon · Upcoming Release
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Grand Theft Auto VI (GTA VI)
                  </h4>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Grand Theft Auto VI is coming soon to Chapel Hill Art Cyber Cafe &amp; Gaming. Until release day, Grand Theft Auto V is ready to play in our gaming lounge.
                  </p>
                  <p className="text-xs text-[#E4E4E7]/85 pt-1">
                    Coming Soon · GTA V Available Now
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2A2D37] flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    message={BUSINESS_CONFIG.whatsappPresets.gtaVi}
                    label="Ask About GTA VI Arrival"
                    variant="secondary"
                    size="sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectForBooking('Grand Theft Auto V')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/45 border border-[#2A2D37] hover:border-[#7DD3FC]/50 text-xs font-semibold text-[#E4E4E7] hover:text-white transition-colors min-h-[40px]"
                  >
                    <span>Play GTA V Instead</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </RevealBlock>

        {/* Social & Competitive Play */}
        <RevealBlock className="space-y-10 pt-10 border-t border-[#2A2D37]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
              Social &amp; Competitive Play
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              More Than A Game. It&apos;s An Experience.
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Gather friends for local multiplayer matchups, join community challenges, or organize a custom group session.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#2A2D37]">
            {SOCIAL_GAMING_OFFERINGS.map((item, idx) => (
              <div
                key={item.title}
                className="border-r border-b border-[#2A2D37] bg-[#09090B]/85 p-5 space-y-2 hover:bg-[#0E5A6A]/15 transition-colors"
              >
                <span className="text-xs font-mono text-[#7DD3FC]">0{idx + 1}</span>
                <h4 className="font-display text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Editable Gaming Packages */}
          <div className="space-y-5">
            <div>
              <h4 className="font-display text-2xl font-bold text-white">
                Gaming Session Packages
              </h4>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                Standard per-game and timed lounge rates in Kenyan Shillings (KES). Reserve your slot via WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EDITABLE_GAMING_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="chamfer-sm bg-[#111216] border border-[#2A2D37] hover:border-[#7DD3FC]/55 hover:-translate-y-1 transition-all duration-250 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>{pkg.participants}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>{pkg.duration}</span>
                      </span>
                    </div>

                    <h5 className="font-display text-xl font-bold text-white">{pkg.name}</h5>
                    <p className="text-xs text-[#7DD3FC] font-medium">{pkg.experience}</p>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{pkg.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#2A2D37] space-y-3">
                    <p className="font-mono tabular-nums text-sm font-semibold text-[#BAE6FD]">
                      {pkg.priceKsh}
                    </p>
                    <WhatsAppButton
                      message={`Hello Chapel Hill! I would like to inquire about the ${pkg.name} (${pkg.experience}, ${pkg.duration}) rate and availability.`}
                      label="Confirm Rate"
                      variant="outline"
                      size="sm"
                      fullWidth
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Tournaments, Sign-Ups & Leaderboard Hub */}
          <TournamentsHub />
        </RevealBlock>

        {/* Gaming Inquiry & Booking Form */}
        <GamingBookingForm preselectedExperience={selectedBookingExp} />
      </div>
    </section>
  );
};
