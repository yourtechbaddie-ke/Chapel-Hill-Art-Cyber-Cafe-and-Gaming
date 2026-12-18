import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  Quote,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  User,
  Briefcase,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  CUSTOMER_TESTIMONIALS,
  TestimonialCategory,
} from '../config/business';
import {
  ALLOWED_REVIEW_CATEGORIES,
  PublishedReview,
  publishReview,
  REVIEW_LIMITS,
  subscribeToPublishedReviews,
} from '../services/reviewsService';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';

type ReviewFilter = 'All' | TestimonialCategory;

const FILTER_TABS: { id: ReviewFilter; label: string }[] = [
  { id: 'All', label: 'All Reviews' },
  { id: 'Cyber & Print', label: 'Cyber & Print' },
  { id: 'Gaming & Simulators', label: 'Gaming & Simulators' },
  { id: 'Creative Studio', label: 'Creative Studio' },
];

const SUGGESTED_SERVICES_BY_CATEGORY: Record<TestimonialCategory, string[]> = {
  'Cyber & Print': [
    'Printing (B/W & Colour)',
    'eCitizen Services',
    'School Applications',
    'Type Setting & Typing',
    'Internet Browsing & Computer Access',
    'Scanning, Binding & Lamination',
    'CV & Document Formatting',
  ],
  'Gaming & Simulators': [
    'PlayStation 5 · FC25 / FC26 / FC27',
    'Grand Theft Auto V (GTA V)',
    'Call of Duty',
    'WRC 10 Car Driving Simulation',
    'Gran Turismo 7 Driving Simulation',
    'Virtual Reality (VR)',
  ],
  'Creative Studio': [
    'Graphic Design & Branding',
    'Business Card Design',
    'Posters & Promotional Flyers',
    'Starter Logo Design',
  ],
};

export const ReviewsPage: React.FC = () => {
  const [liveReviews, setLiveReviews] = useState<PublishedReview[]>([]);
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('All');

  // Review submission form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<TestimonialCategory>('Cyber & Print');
  const [service, setService] = useState<string>(
    SUGGESTED_SERVICES_BY_CATEGORY['Cyber & Print'][0]
  );
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [quote, setQuote] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToPublishedReviews(
      (rows) => {
        setLiveReviews(rows);
      },
      () => {
        // Non-fatal fallback; local testimonials remain visible if offline
      }
    );
    return () => unsubscribe();
  }, []);

  const allPublishedReviews = useMemo<PublishedReview[]>(() => {
    return [
      ...liveReviews,
      ...CUSTOMER_TESTIMONIALS.map((item) => ({
        ...item,
        isLive: false,
      })),
    ];
  }, [liveReviews]);

  const filteredReviews = useMemo(() => {
    if (activeFilter === 'All') return allPublishedReviews;
    return allPublishedReviews.filter((r) => r.category === activeFilter);
  }, [activeFilter, allPublishedReviews]);

  const handleCategoryChange = (nextCategory: TestimonialCategory) => {
    setCategory(nextCategory);
    setService(SUGGESTED_SERVICES_BY_CATEGORY[nextCategory][0]);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const cleanName = name.trim();
    const cleanLocation = location.trim();
    const cleanService = service.trim();
    const cleanQuote = quote.trim();

    if (cleanName.length < REVIEW_LIMITS.nameMin || cleanName.length > REVIEW_LIMITS.nameMax) {
      nextErrors.name = `Please enter your name (${REVIEW_LIMITS.nameMin}–${REVIEW_LIMITS.nameMax} characters).`;
    }
    if (
      cleanLocation.length < REVIEW_LIMITS.locationMin ||
      cleanLocation.length > REVIEW_LIMITS.locationMax
    ) {
      nextErrors.location = `Please enter your area or town (e.g., Katani, Machakos).`;
    }
    if (
      cleanService.length < REVIEW_LIMITS.serviceMin ||
      cleanService.length > REVIEW_LIMITS.serviceMax
    ) {
      nextErrors.service = 'Please select or enter the service you reviewed.';
    }
    if (
      cleanQuote.length < REVIEW_LIMITS.quoteMin ||
      cleanQuote.length > REVIEW_LIMITS.quoteMax
    ) {
      nextErrors.quote = `Please write between ${REVIEW_LIMITS.quoteMin} and ${REVIEW_LIMITS.quoteMax} characters.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await publishReview({
        name,
        location,
        service,
        category,
        rating,
        quote,
      });
      setSubmitSuccess(
        'Thank you! Your review has been published directly to the Chapel Hill Reviews board.'
      );
      setName('');
      setLocation('');
      setRating(5);
      setQuote('');
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to publish your review right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayedStarValue = hoverRating ?? rating;

  return (
    <section className="py-14 lg:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#2A2D37] animate-forge-rise">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
              Verified Community Board · Katani &amp; Machakos
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
              Customer Reviews &amp; Feedback
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
              Read real experiences from clients visiting {BUSINESS_CONFIG.name} at Tani Park, Shop No. 1, or leave your own review below to have it published directly on the website.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="chamfer-sm bg-[#111216] border border-[#0E5A6A]/65 px-5 py-3.5 text-left lg:text-right">
              <p className="text-[11px] font-mono text-[#7DD3FC]">Published Reviews</p>
              <p className="font-display text-2xl font-bold text-white tabular-nums mt-0.5">
                {allPublishedReviews.length} Shared Experiences
              </p>
            </div>
          </div>
        </div>

        {/* Review Submission Form */}
        <RevealBlock className="chamfer-card luxury-conic-frame">
          <SpotlightPanel className="chamfer-card glass-luxe corner-brackets p-6 sm:p-9 lg:p-10 ice-scan-line">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#7DD3FC]">
                  <Sparkles className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                  <span>Direct Review Publishing</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Share Your Experience
                </h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Visited our cyber workstations, printing counter, creative studio, PS5 lounge, or car driving simulators? Your published review helps neighbors across Katani and Machakos know what to expect.
                </p>
                <div className="rounded-xl bg-[#09090B]/85 border border-[#2A2D37] p-4 text-xs text-[#E4E4E7] space-y-1.5">
                  <p className="font-mono text-[#7DD3FC]">Instant Website Publishing</p>
                  <p className="text-[#A1A1AA] leading-relaxed">
                    Submitted reviews go live right away on this page and appear in our Home testimonials showcase.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-[#09090B]/90 border border-[#2A2D37] p-5 sm:p-7 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="review-name"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <User className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Your Name</span>
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        maxLength={REVIEW_LIMITS.nameMax}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        placeholder="e.g. Samuel Mutiso"
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[46px]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Location */}
                    <div>
                      <label
                        htmlFor="review-location"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Your Area / Town</span>
                      </label>
                      <input
                        id="review-location"
                        type="text"
                        maxLength={REVIEW_LIMITS.locationMax}
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          if (errors.location) setErrors((p) => ({ ...p, location: '' }));
                        }}
                        placeholder="e.g. Katani, Machakos"
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[46px]"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.location}</span>
                        </p>
                      )}
                    </div>

                    {/* Division Category */}
                    <div>
                      <label
                        htmlFor="review-category"
                        className="block text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        Department Visited
                      </label>
                      <select
                        id="review-category"
                        value={category}
                        onChange={(e) =>
                          handleCategoryChange(e.target.value as TestimonialCategory)
                        }
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[46px] [color-scheme:dark]"
                      >
                        {ALLOWED_REVIEW_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Service Used */}
                    <div>
                      <label
                        htmlFor="review-service"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Service Used</span>
                      </label>
                      <select
                        id="review-service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          if (errors.service) setErrors((p) => ({ ...p, service: '' }));
                        }}
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[46px] [color-scheme:dark]"
                      >
                        {SUGGESTED_SERVICES_BY_CATEGORY[category].map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interactive Star Rating */}
                  <div>
                    <span className="block text-xs font-semibold text-[#E4E4E7] mb-2">
                      Your Rating
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-[#111216] border border-[#2A2D37]"
                        role="radiogroup"
                        aria-label="Star rating"
                      >
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const active = starValue <= displayedStarValue;
                          return (
                            <button
                              key={starValue}
                              type="button"
                              role="radio"
                              aria-checked={rating === starValue}
                              aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                              onClick={() => setRating(starValue)}
                              onMouseEnter={() => setHoverRating(starValue)}
                              onMouseLeave={() => setHoverRating(null)}
                              className="p-1.5 rounded-md hover:bg-[#191B22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                            >
                              <Star
                                className={`w-5 h-5 transition-colors ${
                                  active
                                    ? 'text-[#7DD3FC] fill-[#7DD3FC]'
                                    : 'text-[#A1A1AA]/40'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-xs font-mono text-[#7DD3FC]">
                        {rating} / 5 Stars
                      </span>
                    </div>
                  </div>

                  {/* Feedback Textarea */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="review-quote"
                        className="text-xs font-semibold text-[#E4E4E7]"
                      >
                        Your Review
                      </label>
                      <span className="text-[11px] font-mono text-[#A1A1AA] tabular-nums">
                        {quote.length} / {REVIEW_LIMITS.quoteMax}
                      </span>
                    </div>
                    <textarea
                      id="review-quote"
                      rows={3}
                      maxLength={REVIEW_LIMITS.quoteMax}
                      value={quote}
                      onChange={(e) => {
                        setQuote(e.target.value);
                        if (errors.quote) setErrors((p) => ({ ...p, quote: '' }));
                      }}
                      placeholder="Tell others about the service speed, print clarity, portal assistance, or gaming session..."
                      className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] resize-y"
                    />
                    {errors.quote && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.quote}</span>
                      </p>
                    )}
                  </div>

                  {submitSuccess && (
                    <div
                      role="status"
                      className="animate-forge-rise rounded-xl bg-[#0E5A6A]/25 border border-[#7DD3FC]/55 p-4 flex items-center gap-3 text-xs sm:text-sm text-[#BAE6FD]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                      <span>{submitSuccess}</span>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="animate-forge-rise rounded-xl bg-rose-950/40 border border-rose-500/50 p-4 flex items-center gap-3 text-xs sm:text-sm text-rose-200"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] disabled:opacity-60 text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all active:scale-[0.98] min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                  >
                    <Send className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                    <span>{isSubmitting ? 'Publishing Review...' : 'Publish Review Now'}</span>
                  </button>
                </form>
              </div>
            </div>
          </SpotlightPanel>
        </RevealBlock>

        {/* Live Published Reviews Feed */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#2A2D37]">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-1">
                Live Client Wall
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Published Customer Reviews
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter published reviews"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111216] border border-[#2A2D37] self-start sm:self-auto"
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
          </div>

          <div
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-card-cascade"
          >
            {filteredReviews.map((item, idx) => {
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

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-mono text-[#7DD3FC] tracking-wide">
                        {item.service}
                      </p>
                      {item.createdAtLabel && (
                        <span className="text-[10.5px] font-mono text-[#A1A1AA]">
                          {item.createdAtLabel}
                        </span>
                      )}
                    </div>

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
        </div>
      </div>
    </section>
  );
};
