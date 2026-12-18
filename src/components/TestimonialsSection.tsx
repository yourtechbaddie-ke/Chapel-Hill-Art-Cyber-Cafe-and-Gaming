import React, { useState, useMemo, useEffect } from 'react';
import { Star, Quote, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import {
  CUSTOMER_TESTIMONIALS,
  TestimonialCategory,
  BUSINESS_CONFIG,
  PageId,
} from '../config/business';
import {
  PublishedReview,
  subscribeToPublishedReviews,
} from '../services/reviewsService';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';

type TestimonialFilter = 'All' | TestimonialCategory;

const FILTER_TABS: { id: TestimonialFilter; label: string }[] = [
  { id: 'All', label: 'All Local Reviews' },
  { id: 'Cyber & Print', label: 'Cyber & Print' },
  { id: 'Gaming & Simulators', label: 'Gaming & Simulators' },
  { id: 'Creative Studio', label: 'Creative Studio' },
];

interface TestimonialsSectionProps {
  onNavigate?: (page: PageId) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<TestimonialFilter>('All');
  const [liveReviews, setLiveReviews] = useState<PublishedReview[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToPublishedReviews(
      (rows) => setLiveReviews(rows),
      () => {
        // Non-fatal fallback; local Katani/Machakos reviews remain visible
      }
    );
    return () => unsubscribe();
  }, []);

  const allReviews = useMemo<PublishedReview[]>(() => {
    return [
      ...liveReviews,
      ...CUSTOMER_TESTIMONIALS.map((item) => ({ ...item, isLive: false })),
    ];
  }, [liveReviews]);

  const visibleTestimonials = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? allReviews
        : allReviews.filter((item) => item.category === activeFilter);
    return filtered.slice(0, 6);
  }, [activeFilter, allReviews]);

  const feedbackWhatsappMessage = `Hello ${BUSINESS_CONFIG.name}! I would like to share my review of my visit at Tani Park, Katani:`;

  return (
    <section
      id="client-testimonials"
      className="py-16 lg:py-22 bg-[#09090B] border-b border-[#2A2D37]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Category Filter */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2A2D37]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
              Local Client Voices · Katani &amp; Machakos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Trusted Across Katani &amp; Machakos
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Feedback from students, professionals, business owners, and players visiting {BUSINESS_CONFIG.name} at Tani Park, Shop No. 1.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter customer testimonials by division"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111216] border border-[#2A2D37] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all min-h-[38px] whitespace-nowrap ${
                    selected
                      ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                      : 'text-[#A1A1AA] hover:text-white border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Reviews Grid */}
        <div
          key={activeFilter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-card-cascade"
        >
          {visibleTestimonials.map((item, idx) => {
            const isLead = idx === 0 && activeFilter === 'All';
            const cardMarkup = (
              <SpotlightPanel
                className={`h-full rounded-2xl glass-luxe ${
                  isLead
                    ? 'corner-brackets p-6 sm:p-7'
                    : 'luxury-bezel border border-[#2A2D37] hover:border-[#7DD3FC]/60 p-6'
                } transition-all duration-300 flex flex-col justify-between gap-5`}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-3.5 h-3.5 text-[#7DD3FC] fill-[#7DD3FC]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="w-5 h-5 text-[#0E5A6A] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-[11px] font-mono text-[#7DD3FC] tracking-wide">
                    {item.service}
                  </p>

                  <blockquote className="text-sm text-[#E4E4E7]/95 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="relative z-10 pt-4 border-t border-[#2A2D37] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#A1A1AA] flex items-center gap-1 mt-0.5">
                      <MapPin
                        className="w-3 h-3 text-[#7DD3FC] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.location}</span>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-[#BAE6FD]/80">
                    {item.category}
                  </span>
                </footer>
              </SpotlightPanel>
            );

            if (isLead) {
              return (
                <div
                  key={item.id}
                  className="rounded-2xl luxury-conic-frame h-full"
                >
                  {cardMarkup}
                </div>
              );
            }

            return (
              <div key={item.id} className="h-full">
                {cardMarkup}
              </div>
            );
          })}
        </div>

        {/* Bottom Review Action Strip */}
        <RevealBlock className="rounded-2xl bg-[#111216] border border-[#2A2D37] px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-base sm:text-lg font-bold text-white">
              Visited our cyber café, print desk, or gaming lounge in Katani?
            </p>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Publish a review directly on our Reviews page or message your feedback to our desk on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 sheen-hover text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap min-h-[44px]"
              >
                <span>Write a Review</span>
                <ArrowRight className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
              </button>
            )}
            <a
              href={buildWhatsAppUrl(feedbackWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/35 text-[#E4E4E7] hover:text-white border border-[#2A2D37] hover:border-[#7DD3FC]/55 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
              <span>Feedback via WhatsApp</span>
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
