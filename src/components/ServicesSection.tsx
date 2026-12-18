import React, { useState, useMemo } from 'react';
import { Search, ShieldAlert, X } from 'lucide-react';
import { CYBER_SERVICE_CATEGORIES, BUSINESS_CONFIG } from '../config/business';
import { ServiceCard } from './ServiceCard';
import { WhatsAppButton } from './WhatsAppButton';

export const ServicesSection: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CYBER_SERVICE_CATEGORIES.filter(
      (cat) => selectedCategoryId === 'all' || cat.id === selectedCategoryId
    )
      .map((cat) => ({
        ...cat,
        items: query
          ? cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategoryId, searchQuery]);

  const totalCount = CYBER_SERVICE_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section id="cyber-division" className="py-12 lg:py-16 border-b border-[#2A2D37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#2A2D37]">
          <div className="lg:col-span-8">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
              Division 01 · {totalCount} Structured Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Cyber, Printing &amp; Online Assistance Catalogue
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
              Browse all {totalCount} everyday digital services—from computer access and crisp document printing to independent online portal assistance, graphic design, and technical support.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <WhatsAppButton
              message={BUSINESS_CONFIG.whatsappPresets.cyber}
              label="Ask About Any Cyber Service"
              variant="secondary"
              size="md"
            />
          </div>
        </div>

        {/* Sticky Sidebar Filter Rail + Main Service Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
          {/* Left Sticky Rail */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
            <div className="relative">
              <label htmlFor="service-search" className="sr-only">
                Search cyber services
              </label>
              <Search
                className="w-4 h-4 text-[#7DD3FC]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search (CV, KRA, Print)..."
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#111216] border border-[#2A2D37] text-sm text-white placeholder-[#A1A1AA]/65 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A1A1AA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter cyber services by category"
              className="flex flex-wrap lg:flex-col gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === 'all'}
                onClick={() => setSelectedCategoryId('all')}
                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold text-left transition-all min-h-[42px] flex items-center justify-between gap-2 ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55'
                    : 'bg-[#111216] text-[#E4E4E7] border border-[#2A2D37] hover:border-[#7DD3FC]/45'
                }`}
              >
                <span>All Categories</span>
                <span className="font-mono tabular-nums text-[#BAE6FD]">{totalCount}</span>
              </button>
              {CYBER_SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategoryId === cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold text-left transition-all min-h-[42px] flex items-center justify-between gap-2 ${
                    selectedCategoryId === cat.id
                      ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55'
                      : 'bg-[#111216] text-[#E4E4E7] border border-[#2A2D37] hover:border-[#7DD3FC]/45'
                  }`}
                >
                  <span className="truncate">
                    {cat.number}. {cat.title.split('&')[0].trim()}
                  </span>
                  <span className="font-mono tabular-nums shrink-0 text-[#BAE6FD]">
                    {cat.items.length}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* Right Main Content */}
          <div key={`${selectedCategoryId}-${searchQuery}`} className="lg:col-span-9">
            {filteredCategories.length === 0 ? (
              <div className="py-14 text-center rounded-2xl bg-[#111216] border border-[#2A2D37] p-8 animate-forge-rise">
                <p className="font-display text-lg font-semibold text-white mb-2">
                  No matching services found
                </p>
                <p className="text-sm text-[#A1A1AA] mb-5">
                  Try a different keyword or reach out directly on WhatsApp to ask if we can assist.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategoryId('all');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#191B22] border border-[#2A2D37] text-xs font-semibold text-white min-h-[40px]"
                  >
                    Reset Filter
                  </button>
                  <WhatsAppButton
                    message={BUSINESS_CONFIG.whatsappPresets.cyber}
                    label="Ask via WhatsApp"
                    size="sm"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredCategories.map((category) => {
                  const isCreative = category.id === 'creative-design';
                  return (
                    <div key={category.id} id={category.id} className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-[#2A2D37]">
                        <div>
                          <p className="text-xs font-mono mb-1 text-[#7DD3FC]">
                            Category {category.number} · {category.items.length} Services
                          </p>
                          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                            {category.title}
                          </h3>
                          <p className="text-sm text-[#A1A1AA] mt-1 max-w-2xl">
                            {category.subtitle}
                          </p>
                        </div>

                        <WhatsAppButton
                          message={category.defaultWhatsappMessage}
                          label="Category Inquiry"
                          variant="outline"
                          size="sm"
                        />
                      </div>

                      {category.disclaimer && (
                        <div className="rounded-xl bg-[#0E5A6A]/18 border border-[#0E5A6A]/55 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                          <ShieldAlert
                            className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p>{category.disclaimer}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {category.items.map((service, idx) => (
                          <ServiceCard
                            key={service.id}
                            service={service}
                            accentTeal={isCreative}
                            index={idx}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
