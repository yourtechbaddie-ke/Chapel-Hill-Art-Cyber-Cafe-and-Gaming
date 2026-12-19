import React from 'react';
import {
  ArrowRight,
  Monitor,
  Gamepad2,
  PenTool,
  ShieldCheck,
  Printer,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  GAMING_EXPERIENCES,
  GALLERY_ITEMS,
  PageId,
  ServiceDivision,
} from '../config/business';
import { Hero } from './Hero';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';
import { OperatingHours } from './OperatingHours';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';
import { KineticRibbon } from './KineticRibbon';
import { FaqAccordion } from './FaqAccordion';
import { ServiceBookingForm } from './ServiceBookingForm';
import { TestimonialsSection } from './TestimonialsSection';

interface HomeSectionProps {
  onNavigate: (page: PageId, division?: ServiceDivision) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate }) => {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_CONFIG.address.mapSearchQuery
  )}`;

  const previewGallery = GALLERY_ITEMS.slice(0, 5);

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* 1. Three Core Pillars — Asymmetric Bento Split */}
      <section className="py-16 lg:py-22 bg-[#09090B] border-b border-[#2A2D37]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
                Three Identities. One Destination.
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Everything Digital, Creative &amp; Playable Under One Roof
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Designed for Katani and Machakos: step in for crisp printing and online portal assistance, stay for console and VR gaming, or commission clean brand visuals.
            </p>
          </RevealBlock>

          <RevealBlock direction="zoom" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Dominant Anchor Card: Cyber Services */}
            <SpotlightPanel className="lg:col-span-6 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/55 hover:border-[#7DD3FC]/65 transition-all duration-300 p-7 flex flex-col justify-between gap-6 ice-scan-line">
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#0E5A6A]/45 border border-[#7DD3FC]/45 flex items-center justify-center text-[#BAE6FD]">
                    <Monitor className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-mono text-[#7DD3FC]">01 · Cyber Café</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                    Cyber &amp; Document Services
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Professional digital assistance, computer access, printing, scanning, binding, lamination, and independent online portal support across 44 services.
                  </p>
                </div>

                <div className="rounded-xl overflow-hidden h-56 sm:h-64 border border-[#2A2D37] ring-1 ring-inset ring-white/5 group">
                  <SmartImage
                    src={BUSINESS_CONFIG.assets.cyberBooth}
                    alt="Clean cyber cafe workstation booth at Chapel Hill Art Cyber Cafe & Gaming"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2A2D37]">
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'cyber')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors min-h-[40px]"
                >
                  <span>Browse All 44 Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <WhatsAppButton
                  message={BUSINESS_CONFIG.whatsappPresets.cyber}
                  label="Inquire"
                  variant="primary"
                  size="sm"
                />
              </div>
            </SpotlightPanel>

            {/* Right Stacked Asymmetric Cards: Gaming Lounge + Creative Studio */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <SpotlightPanel className="flex-1 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#2A2D37] hover:border-[#7DD3FC]/60 transition-all duration-300 p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="relative z-10 sm:col-span-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7DD3FC] mb-2">
                      <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                      <span>02 · Gaming Arena</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Gaming Experiences
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      PS5, Call of Duty: Modern Warfare, GTA V, car driving simulation, and Virtual Reality.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'gaming')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors min-h-[40px]"
                    >
                      <span>Explore Gaming</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <WhatsAppButton
                      message={BUSINESS_CONFIG.whatsappPresets.ps5}
                      label="Check Slots"
                      variant="outline"
                      size="sm"
                    />
                  </div>
                </div>
                <div className="relative z-10 sm:col-span-5 h-44 sm:h-full min-h-[168px] rounded-xl overflow-hidden border border-[#2A2D37] ring-1 ring-inset ring-white/5 group">
                  <SmartImage
                    src={BUSINESS_CONFIG.assets.rogWorkstation}
                    alt="High-FPS gaming station and display at Chapel Hill Art Cyber Cafe & Gaming"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </div>
              </SpotlightPanel>

              <SpotlightPanel className="flex-1 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/45 hover:border-[#7DD3FC]/60 transition-all duration-300 p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="relative z-10 sm:col-span-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7DD3FC] mb-2">
                      <PenTool className="w-4 h-4" aria-hidden="true" />
                      <span>03 · Creative Studio</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Creative &amp; Print Studio
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      Graphic design, branding, business cards, posters, flyers, and digital promotional materials.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'creative')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors min-h-[40px]"
                    >
                      <span>View Creative Studio</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <WhatsAppButton
                      message={BUSINESS_CONFIG.whatsappPresets.creative}
                      label="Start Design"
                      variant="secondary"
                      size="sm"
                    />
                  </div>
                </div>
                <div className="relative z-10 sm:col-span-5 h-44 sm:h-full min-h-[168px] rounded-xl overflow-hidden border border-[#2A2D37] ring-1 ring-inset ring-white/5 group">
                  <SmartImage
                    src={BUSINESS_CONFIG.assets.largeFormatPrinter}
                    alt="Large format colour graphic printing production"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </div>
              </SpotlightPanel>
            </div>
          </RevealBlock>
        </div>
      </section>

      <KineticRibbon />

      {/* 2. Featured Gaming Section — "The Game Starts Here." */}
      <section className="py-16 lg:py-22 forge-section-band border-b border-[#2A2D37]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
                Featured Gaming Showcase · Katani &amp; Machakos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                The Game Starts Here.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services', 'gaming')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 sheen-hover text-sm font-semibold transition-all active:scale-[0.98] self-start lg:self-auto min-h-[44px]"
            >
              <span>All Gaming Experiences &amp; Booking</span>
              <ArrowRight className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
            </button>
          </RevealBlock>

          <RevealBlock className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GAMING_EXPERIENCES.map((exp, idx) => {
              const topFramed = exp.id === 'gta-v' || exp.id === 'call-of-duty';
              const cardInner = (
                <SpotlightPanel
                  className={`group rounded-2xl overflow-hidden glass-luxe ${
                    idx === 0 ? 'corner-brackets h-full' : 'luxury-bezel border border-[#2A2D37] hover:border-[#7DD3FC]/65'
                  } transition-all duration-300 flex flex-col h-full`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      idx === 0 ? 'h-64 sm:h-72' : 'h-56'
                    }`}
                  >
                    <SmartImage
                      src={exp.image}
                      alt={exp.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06] ${
                        exp.id === 'call-of-duty'
                          ? 'object-[50%_18%]'
                          : exp.id === 'driving-simulation'
                          ? 'object-[50%_42%]'
                          : topFramed
                          ? 'object-top'
                          : 'object-center'
                      }`}
                      containerClassName="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/55 to-transparent"
                    />
                    <div className="z-10 absolute inset-x-0 bottom-0 px-4 pb-3.5 sm:px-5 sm:pb-4">
                      <p
                        className={`font-mono text-[#7DD3FC] leading-snug tracking-tight mb-1 break-words ${
                          idx === 0
                            ? 'text-[11px] sm:text-xs'
                            : 'text-[10.5px] sm:text-[11px]'
                        }`}
                      >
                        {exp.badgeLabel} · {exp.tagline}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                        {exp.name}
                      </h3>
                    </div>
                  </div>
                  <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A2D37]">
                      <span className="text-xs text-[#E4E4E7]/85">
                        {exp.highlights.join(' · ')}
                      </span>
                      <WhatsAppButton
                        message={exp.whatsappMessage}
                        label="Inquire"
                        variant="outline"
                        size="sm"
                      />
                    </div>
                  </div>
                </SpotlightPanel>
              );

              if (idx === 0) {
                return (
                  <div
                    key={exp.id}
                    className="md:col-span-2 lg:col-span-2 rounded-2xl luxury-conic-frame"
                  >
                    {cardInner}
                  </div>
                );
              }

              return <React.Fragment key={exp.id}>{cardInner}</React.Fragment>;
            })}

            {/* GTA VI — Coming Soon */}
            <SpotlightPanel className="rounded-2xl overflow-hidden glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/65 hover:border-[#7DD3FC]/65 transition-all duration-300 flex flex-col ice-scan-line">
              <div className="relative overflow-hidden h-56 group">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.gtaPoster}
                  alt="Grand Theft Auto VI promotional artwork — Coming Soon to Chapel Hill Art Cyber Cafe & Gaming"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#191B22] via-[#09090B]/55 to-transparent"
                />
                <div className="z-10 absolute inset-x-0 bottom-0 px-4 pb-3.5 sm:px-5 sm:pb-4">
                  <p className="text-[10.5px] sm:text-[11px] font-mono text-[#7DD3FC] leading-snug tracking-tight mb-1 break-words">
                    Coming Soon · Upcoming Title
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                    Grand Theft Auto VI
                  </h3>
                </div>
              </div>
              <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Coming soon to Chapel Hill Art Cyber Cafe &amp; Gaming. Meanwhile, Grand Theft Auto V is available to play in our lounge today.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A2D37]">
                  <span className="text-xs text-[#E4E4E7]/85">
                    Coming Soon · Notify via WhatsApp
                  </span>
                  <WhatsAppButton
                    message={BUSINESS_CONFIG.whatsappPresets.gtaVi}
                    label="Ask for Updates"
                    variant="secondary"
                    size="sm"
                  />
                </div>
              </div>
            </SpotlightPanel>
          </RevealBlock>

          {/* Compact Tournaments & Leaderboard Teaser */}
          <RevealBlock className="mt-8 rounded-2xl bg-[#111216]/90 border border-[#0E5A6A]/60 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-mono text-[#7DD3FC]">
                Katani Gaming Cups · Live Player Roster &amp; Standings
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Weekly FC26 Weekend Cup, WRC 10 Lap Attack &amp; Call of Duty Clash
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA]">
                Register your gamertag online and view verified lounge leaderboard rankings at Tani Park Shop No. 1.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services', 'gaming')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all shrink-0 min-h-[44px]"
            >
              <span>Tournaments &amp; Leaderboard</span>
              <ArrowRight className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
            </button>
          </RevealBlock>
        </div>
      </section>

      {/* 3. Why Choose Chapel Hill — Structural Editorial Grid */}
      <section className="py-16 lg:py-22 bg-[#09090B] border-b border-[#2A2D37]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealBlock direction="left" className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
                Everyday Convenience &amp; Unhurried Play
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Why Choose {BUSINESS_CONFIG.name}
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Whether you are rushing to print an application, need careful guidance through an online form, or want to unwind on PS5, Call of Duty, or Virtual Reality, our shop at Tani Park delivers dependable service without guesswork.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111216] border border-[#2A2D37] hover:border-[#7DD3FC]/60 text-sm font-semibold text-white transition-colors min-h-[44px]"
                >
                  <span>About Us</span>
                  <ArrowRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-sm font-semibold text-white border border-[#7DD3FC]/40 sheen-hover transition-colors min-h-[44px]"
                >
                  <span>View Rate Guide</span>
                </button>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t sm:border-t-0 border-[#2A2D37]">
              <div className="p-6 sm:border-r sm:border-b border-[#2A2D37] space-y-3 hover:bg-[#111216] transition-colors">
                <Printer className="w-5 h-5 text-[#7DD3FC]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  Full Cyber &amp; Print Suite
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  From CV creation, typing, and PDF conversions to colour printing, binding, lamination, and passport photos.
                </p>
              </div>

              <div className="p-6 sm:border-b border-[#2A2D37] space-y-3 hover:bg-[#111216] transition-colors">
                <ShieldCheck className="w-5 h-5 text-[#7DD3FC]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  Privacy-First Portal Help
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Independent assistance with eCitizen, KRA, HELB, SHA, and job or school portals while respecting your confidential details.
                </p>
              </div>

              <div className="p-6 sm:border-r border-[#2A2D37] space-y-3 hover:bg-[#111216] transition-colors">
                <Sparkles className="w-5 h-5 text-[#7DD3FC]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  In-House Creative Studio
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Posters, flyers, business cards, basic logos, and promotional graphics designed and printed cleanly.
                </p>
              </div>

              <div className="p-6 space-y-3 hover:bg-[#111216] transition-colors">
                <Clock className="w-5 h-5 text-[#7DD3FC]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  Open Seven Days a Week
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Open 8:00 AM to 8:00 PM Monday–Saturday and 2:00 PM to 8:00 PM on Sundays in Katani, Machakos.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Editorial Gallery Preview */}
      <section className="py-16 lg:py-22 bg-[#111216]/60 border-b border-[#2A2D37]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
                Visual Showcase
              </p>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                Inside {BUSINESS_CONFIG.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors min-h-[40px]"
            >
              <span>Open Full Photo Gallery ({GALLERY_ITEMS.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </RevealBlock>

          <RevealBlock direction="zoom" className="grid grid-cols-2 md:grid-cols-12 gap-4">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className={`group relative rounded-xl overflow-hidden border border-[#2A2D37] hover:border-[#7DD3FC]/70 hover:-translate-y-1 transition-all duration-300 bg-[#09090B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] luxury-bezel ${
                  idx === 0 || idx === 1
                    ? 'col-span-2 md:col-span-6 h-56 sm:h-64'
                    : 'col-span-1 md:col-span-4 aspect-[4/3] max-h-60'
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.id === 'gal-desk-noir' ? 'object-[50%_46%]' : 'object-center'
                  }`}
                  containerClassName="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/20 to-transparent"
                />
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-[#09090B]/70 backdrop-blur-md border border-white/10 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <p className="text-[11px] font-mono text-[#7DD3FC]">{item.category}</p>
                  <p className="text-xs sm:text-sm font-display font-bold text-white truncate">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </RevealBlock>
        </div>
      </section>

      {/* 5. Customer Testimonials (Katani & Machakos) */}
      <TestimonialsSection onNavigate={onNavigate} />

      {/* 6. Interactive FAQ Accordion */}
      <FaqAccordion />

      {/* 7. Interactive Service Booking Form */}
      <ServiceBookingForm />

      {/* 8. Location, Live Operating Hours & WhatsApp CTA */}
      <section className="py-16 lg:py-22 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <RevealBlock direction="left" className="lg:col-span-6">
              <div className="h-full chamfer-card luxury-conic-frame">
                <SpotlightPanel className="h-full chamfer-card glass-luxe corner-brackets p-7 sm:p-9 flex flex-col justify-between ice-scan-line">
                  <div className="relative z-10 space-y-4">
                    <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
                      Visit Us in Katani
                    </p>
                    <h2 className="font-display text-3xl font-bold text-white tracking-tight text-balance">
                      Ready to Print, Create, or Play?
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      Find us at <strong className="text-white">{BUSINESS_CONFIG.address.full}</strong>, or message us directly on WhatsApp to ask about cyber services, design turnaround, or gaming slot availability.
                    </p>

                    <div className="pt-2 space-y-2.5 text-sm text-[#E4E4E7]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-1" aria-hidden="true" />
                        <span>{BUSINESS_CONFIG.address.full}</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5">
                    <WhatsAppButton
                      message={BUSINESS_CONFIG.whatsappPresets.general}
                      label="Message on WhatsApp"
                      variant="primary"
                      size="lg"
                    />
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/35 text-[#E4E4E7] hover:text-white border border-[#2A2D37] hover:border-[#7DD3FC]/55 text-sm font-medium transition-colors min-h-[48px]"
                    >
                      <MapPin className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </SpotlightPanel>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <OperatingHours />
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
};
