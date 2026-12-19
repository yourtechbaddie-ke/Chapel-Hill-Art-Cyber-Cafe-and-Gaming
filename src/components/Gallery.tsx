import React, { useState, useMemo } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/business';
import { SmartImage } from './SmartImage';
import { GalleryLightbox } from './GalleryLightbox';

const CATEGORIES = [
  'All',
  'Cyber Café',
  'Gaming Stations',
  'PS5 Gaming',
  'Driving Simulation',
  'Virtual Reality',
  'Creative Services',
  'Business Environment',
] as const;

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    if (lightboxIndex === null || visibleItems.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null || visibleItems.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
  };

  return (
    <section className="py-14 lg:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="pb-8 border-b border-[#2A2D37] animate-forge-rise">
          <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
            Visual Archive · {GALLERY_ITEMS.length} Photographs
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Chapel Hill Art Cyber Cafe &amp; Gaming Gallery
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
            Explore our workstations, PS5 &amp; Call of Duty stations, Virtual Reality, print production equipment, and creative visual assets. Select any photograph to view it full-screen.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all min-h-[40px] whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55'
                    : 'bg-[#111216] text-[#E4E4E7] border border-[#2A2D37] hover:border-[#7DD3FC]/45 hover:text-white'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Gallery Grid with Staggered Cascade */}
        <div
          key={selectedCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          {visibleItems.map((item, idx) => {
            const isDeskPortrait = item.id === 'gal-desk-noir';
            const isFeatured = !isDeskPortrait && idx % 7 === 0;
            const isCodOrGta =
              item.id === 'gal-cod-mw' ||
              item.id === 'gal-gta-v-trio' ||
              item.id === 'gal-gta-street' ||
              item.id === 'gal-gta-sunset';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                style={{ animationDelay: `${Math.min(idx * 45, 360)}ms` }}
                className={`animate-card-cascade group relative rounded-2xl overflow-hidden glass-luxe luxury-bezel border border-[#2A2D37] hover:border-[#7DD3FC]/65 hover:-translate-y-1 transition-all duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                  isFeatured
                    ? 'sm:col-span-2 lg:col-span-8'
                    : 'sm:col-span-1 lg:col-span-4'
                }`}
              >
                <div
                  className={`${
                    isFeatured
                      ? 'aspect-[16/9] max-h-[340px]'
                      : 'aspect-[4/3] max-h-[280px]'
                  } w-full overflow-hidden relative bg-[#09090B]`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${
                      isCodOrGta
                        ? 'object-[50%_18%]'
                        : isDeskPortrait
                        ? 'object-[50%_46%]'
                        : 'object-center'
                    }`}
                    containerClassName="w-full h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent opacity-85"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#09090B]/85 backdrop-blur-md border border-[#7DD3FC]/40 text-[#7DD3FC] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 space-y-1">
                  <p className="text-[11px] font-mono text-[#7DD3FC]">{item.category}</p>
                  <h2 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#A1A1AA] line-clamp-2">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
};
