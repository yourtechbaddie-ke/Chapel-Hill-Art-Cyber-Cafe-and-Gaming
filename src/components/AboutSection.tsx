import React from 'react';
import { Monitor, Gamepad2, PenTool, HeartHandshake, ShieldCheck, Layers } from 'lucide-react';
import { BUSINESS_CONFIG, PageId, ServiceDivision } from '../config/business';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';
import { RevealBlock } from './RevealBlock';

interface AboutSectionProps {
  onNavigate: (page: PageId, division?: ServiceDivision) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const chapters = [
    {
      icon: Monitor,
      title: 'Who We Are',
      body: 'Chapel Hill Art Cyber Cafe & Gaming is a technology, creative, and entertainment space located at Tani Park, Shop No. 1, Katani, Machakos, Kenya. We serve students, professionals, families, creators, and gamers looking for dependable tools and welcoming service.',
    },
    {
      icon: Layers,
      title: 'What We Offer',
      body: 'Under one roof, we combine 44+ structured cyber and document services—computer access, typing, printing, scanning, binding, lamination, and independent portal assistance—with console and VR gaming plus in-house graphic design.',
    },
    {
      icon: HeartHandshake,
      title: 'Our Approach to Customer Service',
      body: 'Technology works best when someone patient is ready to guide you. Whether you are formatting a CV, preparing university uploads, or trying Virtual Reality for the first time, we offer clear, practical assistance without rush.',
    },
    {
      icon: ShieldCheck,
      title: 'Our Commitment to Digital Convenience',
      body: 'We make essential digital tasks straightforward while respecting customer privacy. When assisting with online registrations or applications, we work alongside you transparently and avoid holding sensitive personal passwords unnecessarily.',
    },
    {
      icon: Gamepad2,
      title: 'Gaming and Entertainment',
      body: 'From PlayStation 5 and Grand Theft Auto V to Call of Duty, car driving simulation, and Virtual Reality, our gaming zone gives Katani and Machakos players a dedicated space for solo sessions, multiplayer matchups, and community play.',
    },
    {
      icon: PenTool,
      title: 'Creative Services',
      body: 'Our creative desk supports local businesses, events, and individuals with graphic design, business cards, posters, flyers, basic logos, and print-ready promotional materials.',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#2A2D37] animate-forge-rise">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
              About {BUSINESS_CONFIG.name} · Katani, Machakos
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight text-balance">
              {BUSINESS_CONFIG.campaignHeadline}
            </h1>
            <p className="text-base sm:text-lg text-[#E4E4E7] leading-relaxed">
              At Chapel Hill Art Cyber Cafe &amp; Gaming, we bring digital convenience, creative expression, and gaming entertainment together in one destination.
            </p>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Whether you need assistance with everyday digital tasks, professional document services, creative design, or an exciting gaming experience, we provide a welcoming space where technology meets possibility.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <WhatsAppButton
                message={BUSINESS_CONFIG.whatsappPresets.general}
                label="Chat With Us"
                variant="primary"
                size="lg"
              />
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-5 py-3 rounded-lg bg-[#111216] hover:bg-[#191B22] border border-[#2A2D37] hover:border-[#7DD3FC]/55 text-sm font-semibold text-white transition-colors min-h-[48px]"
              >
                Explore All Services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-lg bg-transparent hover:bg-[#111216] border border-[#2A2D37] text-sm font-semibold text-[#A1A1AA] hover:text-[#7DD3FC] transition-colors min-h-[48px]"
              >
                Visit Tani Park, Shop No. 1
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="animate-float-slow chamfer-card luxury-conic-frame h-56 sm:h-64 lg:h-72">
              <div className="chamfer-card overflow-hidden h-full bg-[#111216] ice-scan-line corner-brackets">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.heroDesk}
                  alt="Chapel Hill cyber workstation and gaming desk setup"
                  className="w-full h-full object-cover object-[50%_46%]"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Editorial Chapter Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealBlock direction="left" className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
              Six Chapters of Chapel Hill
            </p>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">
              Built for Katani&apos;s Daily Work &amp; Play
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Every service inside {BUSINESS_CONFIG.name} is designed around practical speed, careful human support, and quality equipment.
            </p>
            <div className="rounded-xl overflow-hidden border border-[#0E5A6A]/60 h-48 bg-[#111216]">
              <SmartImage
                src={BUSINESS_CONFIG.assets.cyberBooth}
                alt="Dedicated digital workstation booth inside Chapel Hill Art Cyber Cafe & Gaming"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-8 divide-y divide-[#2A2D37] border-t border-b border-[#2A2D37]">
            {chapters.map((chapter, idx) => {
              const IconComp = chapter.icon;
              return (
                <article
                  key={chapter.title}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start hover:bg-[#0E5A6A]/12 px-4 transition-colors"
                >
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-[#7DD3FC]">
                      0{idx + 1}
                    </span>
                    <span className="w-9 h-9 rounded-lg bg-[#191B22] border border-[#0E5A6A]/70 flex items-center justify-center text-[#7DD3FC]">
                      <IconComp className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{chapter.body}</p>
                  </div>
                </article>
              );
            })}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
