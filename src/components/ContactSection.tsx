import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { OperatingHours } from './OperatingHours';
import { WhatsAppButton } from './WhatsAppButton';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';
import { ServiceBookingForm } from './ServiceBookingForm';
import { TaniParkMap } from './TaniParkMap';

const CONTEXTUAL_TOPICS = [
  { label: 'General Inquiry', message: BUSINESS_CONFIG.whatsappPresets.general },
  { label: 'Cyber Services', message: BUSINESS_CONFIG.whatsappPresets.cyber },
  { label: 'Printing & Documents', message: BUSINESS_CONFIG.whatsappPresets.printing },
  { label: 'Graphic Design', message: BUSINESS_CONFIG.whatsappPresets.creative },
  { label: 'PS5 Gaming', message: BUSINESS_CONFIG.whatsappPresets.ps5 },
  { label: 'GTA V', message: BUSINESS_CONFIG.whatsappPresets.gta },
  { label: 'Call of Duty', message: BUSINESS_CONFIG.whatsappPresets.cod },
  { label: 'Driving Simulation', message: BUSINESS_CONFIG.whatsappPresets.driving },
  { label: 'Virtual Reality (VR)', message: BUSINESS_CONFIG.whatsappPresets.vr },
  { label: 'Gaming Tournaments', message: BUSINESS_CONFIG.whatsappPresets.tournaments },
];

export const ContactSection: React.FC = () => {

  return (
    <section className="py-14 lg:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="pb-8 border-b border-[#2A2D37] animate-forge-rise">
          <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
            Katani · Machakos · Kenya
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Contact &amp; Location
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
            Visit us at Tani Park, Shop No. 1 in Katani, call us directly, or message our team on WhatsApp with a prefilled topic below.
          </p>
        </div>

        {/* Main Grid: Verified Contact Card + Operating Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <RevealBlock direction="left" className="lg:col-span-6">
            <div className="h-full chamfer-card luxury-conic-frame">
              <SpotlightPanel className="h-full chamfer-card glass-luxe corner-brackets p-6 sm:p-8 flex flex-col justify-between gap-8 ice-scan-line">
                <div className="relative z-10 space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      {BUSINESS_CONFIG.name}
                    </h2>
                    <p className="text-xs font-mono text-[#7DD3FC] mt-1">
                      {BUSINESS_CONFIG.tagline}
                    </p>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-mono text-[#7DD3FC]">Physical Address</p>
                        <p className="text-white font-medium mt-0.5">
                          {BUSINESS_CONFIG.address.line1},
                          <br />
                          {BUSINESS_CONFIG.address.area}, {BUSINESS_CONFIG.address.county},
                          <br />
                          {BUSINESS_CONFIG.address.country}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-mono text-[#7DD3FC]">WhatsApp / Phone</p>
                        <a
                          href={BUSINESS_CONFIG.contact.phoneHref}
                          className="text-white hover:text-[#7DD3FC] font-mono tabular-nums text-base font-semibold mt-0.5 inline-block transition-colors"
                        >
                          {BUSINESS_CONFIG.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap gap-3.5 pt-4 border-t border-[#2A2D37]">
                  <WhatsAppButton
                    message={BUSINESS_CONFIG.whatsappPresets.general}
                    label="Open WhatsApp Chat"
                    variant="primary"
                    size="lg"
                  />
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/40 text-white border border-[#2A2D37] hover:border-[#7DD3FC]/55 text-sm font-semibold transition-colors min-h-[48px]"
                  >
                    <Phone className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </SpotlightPanel>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-6">
            <OperatingHours />
          </RevealBlock>
        </div>

        {/* Service & Delivery Booking Form */}
        <ServiceBookingForm contained id="contact-booking-form" />

        {/* Contextual Quick WhatsApp Inquiry Matrix */}
        <RevealBlock className="rounded-2xl bg-[#111216] border border-[#2A2D37] p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Quick WhatsApp Inquiries
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
              Choose a topic below to open WhatsApp with a prefilled inquiry message.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CONTEXTUAL_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#09090B] hover:bg-[#0E5A6A]/35 border border-[#2A2D37] hover:border-[#7DD3FC]/60 hover:-translate-y-0.5 text-xs font-semibold text-[#E4E4E7] hover:text-white transition-all min-h-[44px]"
              >
                <span className="truncate">{topic.label}</span>
                <MessageCircle className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </RevealBlock>

        {/* Location Map Section */}
        <RevealBlock direction="zoom">
          <TaniParkMap />
        </RevealBlock>
      </div>
    </section>
  );
};
