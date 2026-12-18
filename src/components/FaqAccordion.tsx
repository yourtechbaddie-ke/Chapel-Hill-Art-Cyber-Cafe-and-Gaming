import React, { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS, FaqCategory } from '../config/business';
import { RevealBlock } from './RevealBlock';
import { WhatsAppButton } from './WhatsAppButton';

const FAQ_FILTERS: ('All' | FaqCategory)[] = [
  'All',
  'PS5 & Gaming',
  'Printing & Formats',
  'Cyber & Portals',
];

export const FaqAccordion: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleFaqs = useMemo(() => {
    if (selectedFilter === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedFilter);
  }, [selectedFilter]);

  const handleFilterChange = (category: 'All' | FaqCategory) => {
    setSelectedFilter(category);
    const matching =
      category === 'All'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === category);
    setOpenId(matching[0]?.id ?? null);
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-22 forge-section-band border-b border-[#2A2D37]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header & Category Filter Controls */}
          <RevealBlock direction="left" className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-mono text-[#7DD3FC] tracking-wide mb-2.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                <span>Quick Answers · Before You Visit</span>
              </p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Clear details on PlayStation 5 controller reservations, supported printing formats, and what to bring for online portal or cyber assistance.
              </p>
            </div>

            {/* Interactive Topic Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter frequently asked questions by topic"
              className="flex flex-wrap gap-2"
            >
              {FAQ_FILTERS.map((category) => {
                const isActive = selectedFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all min-h-[40px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                      isActive
                        ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55'
                        : 'bg-[#111216] text-[#E4E4E7] border border-[#2A2D37] hover:border-[#7DD3FC]/45 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          {/* Right Interactive Accordion List */}
          <RevealBlock direction="right" className="lg:col-span-7 space-y-3.5">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className={`animate-card-cascade rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'glass-luxe luxury-bezel border-[#7DD3FC]/60'
                      : 'bg-[#111216]/80 backdrop-blur-md border-[#2A2D37] hover:border-[#0E5A6A]/85'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7DD3FC] min-h-[56px]"
                    >
                      <div className="space-y-1">
                        <span className="block text-[11px] font-mono text-[#7DD3FC]">
                          0{idx + 1} · {item.category}
                        </span>
                        <span className="block font-display text-base sm:text-lg font-bold text-white leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-1 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#0E5A6A] border-[#7DD3FC]/55 text-white rotate-180'
                            : 'bg-[#191B22] border-[#2A2D37] text-[#7DD3FC]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#2A2D37]/70 space-y-4">
                        <p className="text-sm text-[#A1A1AA] leading-relaxed pt-3">
                          {item.answer}
                        </p>
                        {item.whatsappPreset && (
                          <div>
                            <WhatsAppButton
                              message={item.whatsappPreset}
                              label="Ask About This on WhatsApp"
                              variant="outline"
                              size="sm"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
