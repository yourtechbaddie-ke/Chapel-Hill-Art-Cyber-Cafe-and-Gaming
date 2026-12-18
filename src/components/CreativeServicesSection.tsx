import React from 'react';
import {
  PenTool,
  CreditCard,
  Image,
  FileImage,
  Sparkles,
  Shapes,
  Megaphone,
  Layers,
} from 'lucide-react';
import { BUSINESS_CONFIG, CYBER_SERVICE_CATEGORIES } from '../config/business';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';

export const CreativeServicesSection: React.FC = () => {
  const creativeCategory = CYBER_SERVICE_CATEGORIES.find(
    (c) => c.id === 'creative-design'
  );
  const creativeItems = creativeCategory?.items ?? [];

  const studioIcons = [PenTool, CreditCard, Image, FileImage, Sparkles, Shapes, Megaphone];

  return (
    <section
      id="creative-division"
      className="relative overflow-hidden py-14 lg:py-20 bg-[#111216]/45 border-b border-[#2A2D37]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Studio Header Split */}
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-10 border-b border-[#2A2D37]">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2.5">
                Division 02 · In-House Creative &amp; Print Studio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.08] text-balance">
                Visual Identity, Print Design &amp;{' '}
                <span className="text-[#7DD3FC]">Digital Collateral</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                An independent design and print studio inside Chapel Hill—crafting clean posters, flyers, business cards, starter logos, and cohesive brand visuals tailored for local businesses, creators, and events.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <WhatsAppButton
                message={BUSINESS_CONFIG.whatsappPresets.creative}
                label="Inquire About Design Services"
                variant="primary"
                size="md"
              />
              <WhatsAppButton
                message={BUSINESS_CONFIG.whatsappPresets.printing}
                label="Ask About Print Finishes"
                variant="outline"
                size="md"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-12 gap-4 items-stretch">
            <div className="animate-float-slow col-span-7 rounded-2xl overflow-hidden border border-[#0E5A6A]/55 bg-[#09090B] min-h-[250px] forge-shadow group">
              <SmartImage
                src={BUSINESS_CONFIG.assets.largeFormatPrinter}
                alt="Large format colour graphic printing machine at work"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="animate-float-delayed flex-1 rounded-2xl overflow-hidden border border-[#2A2D37] bg-[#191B22] group">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.printBrochures}
                  alt="Printed full-colour flyers and marketing brochures"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="chamfer-sm bg-[#0E5A6A]/35 border border-[#7DD3FC]/35 p-4 ice-scan-line">
                <p className="text-[11px] font-mono text-[#7DD3FC]">Studio Output</p>
                <p className="text-sm font-display font-bold text-white mt-0.5">
                  Concept to Print
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Asymmetric Bento Grid for 7 Creative Offerings */}
        <RevealBlock direction="zoom" className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {creativeItems.map((item, idx) => {
            const IconComp = studioIcons[idx] || PenTool;
            const isWide = idx === 0 || idx === 4;
            return (
              <SpotlightPanel
                key={item.id}
                className={`${
                  isWide ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-4'
                } rounded-2xl bg-[#09090B] border border-[#2A2D37] hover:border-[#7DD3FC]/60 hover:-translate-y-1 transition-all duration-250 p-6 flex flex-col justify-between gap-5`}
              >
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-lg bg-[#0E5A6A]/40 border border-[#7DD3FC]/40 flex items-center justify-center text-[#BAE6FD]">
                      <IconComp className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-mono text-[#7DD3FC]">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{item.name}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.description}</p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#2A2D37]">
                  <WhatsAppButton
                    message={item.whatsappMessage}
                    label="Request Design"
                    variant="outline"
                    size="sm"
                    fullWidth
                  />
                </div>
              </SpotlightPanel>
            );
          })}
        </RevealBlock>

        {/* Authentic Production & Brand Showcase */}
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#2A2D37] glass-luxe luxury-bezel corner-brackets group">
            <div className="h-56 sm:h-64 overflow-hidden">
              <SmartImage
                src={BUSINESS_CONFIG.assets.inkjetPrinthead}
                alt="Multi-channel colour printer head producing crisp graphics"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="p-6 space-y-2">
              <p className="text-xs font-mono text-[#7DD3FC]">Design to Print Workflow</p>
              <h3 className="font-display text-xl font-bold text-white">
                In-House Layout &amp; Physical Output
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Go seamlessly from concept and digital layout straight to colour prints, flyers, laminated notices, or digital-ready social files in Katani.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/55 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#7DD3FC]">
                <Layers className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                <span>Portfolio &amp; Sample Display</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Authentic Print &amp; Studio Work
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Below is a view of our studio print finish capabilities alongside reserved slots for verified project work—we never present fabricated client case studies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#2A2D37] bg-[#09090B] flex items-center gap-4 p-3.5">
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-[#0E5A6A]/60">
                  <SmartImage
                    src={BUSINESS_CONFIG.assets.printBrochures}
                    alt="Full-colour printed flyers, brochures, and collateral from the Chapel Hill print desk"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#7DD3FC]">Studio Print Output</p>
                  <p className="text-sm font-semibold text-white">
                    Posters, Flyers &amp; Cards
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    Custom layout &amp; colour print production
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-[#0E5A6A]/70 bg-[#09090B]/80 p-4 flex flex-col justify-center">
                <p className="text-xs font-mono text-[#7DD3FC] mb-1">Sample Slot · Open</p>
                <p className="text-sm font-semibold text-white">
                  Future Client Work Showcase
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Reserved for verified client posters, logos, and business cards with owner permission.
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
