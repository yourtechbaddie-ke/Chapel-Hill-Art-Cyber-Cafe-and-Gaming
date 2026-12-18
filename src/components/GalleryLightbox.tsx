import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../config/business';
import { SmartImage } from './SmartImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${current.title}`}
      className="fixed inset-0 z-50 bg-[#09090B]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs font-mono text-[#7DD3FC]">
            {current.category} · {activeIndex + 1} / {items.length}
          </p>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white truncate">
            {current.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image lightbox"
          className="w-11 h-11 rounded-lg bg-[#191B22] border border-[#2A2D37] text-white hover:border-[#7DD3FC] flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photograph"
          className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-lg bg-[#111216]/90 border border-[#2A2D37] text-white hover:border-[#7DD3FC] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          key={current.id}
          className="animate-zoom-lightbox max-h-[72vh] w-full flex items-center justify-center px-12 sm:px-16"
        >
          <SmartImage
            src={current.src}
            alt={current.alt}
            className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl border border-[#0E5A6A]/70 forge-shadow"
            containerClassName="w-96 h-64 rounded-xl"
            eager
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next photograph"
          className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-lg bg-[#111216]/90 border border-[#2A2D37] text-white hover:border-[#7DD3FC] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Caption */}
      <div
        className="max-w-3xl mx-auto text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm text-[#A1A1AA]">{current.caption}</p>
      </div>
    </div>
  );
};
