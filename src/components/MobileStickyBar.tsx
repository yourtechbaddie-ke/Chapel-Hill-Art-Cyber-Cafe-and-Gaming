import React from 'react';
import { Calculator, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, PageId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface MobileStickyBarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onQuickBook: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  activePage,
  onNavigate,
  onQuickBook,
}) => {
  return (
    <div
      role="region"
      aria-label="Quick booking and pricing actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#09090B]/95 backdrop-blur-xl border-t border-[#2A2D37] shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.9)]"
    >
      <div className="grid grid-cols-3 h-full divide-x divide-[#2A2D37]">
        <button
          type="button"
          onClick={() => onNavigate('pricing')}
          className={`flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap min-h-[44px] ${
            activePage === 'pricing'
              ? 'bg-[#0E5A6A]/35 text-[#7DD3FC]'
              : 'text-[#E4E4E7] active:bg-[#191B22]'
          }`}
        >
          <Calculator className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
          <span>KES Rates</span>
        </button>

        <button
          type="button"
          onClick={onQuickBook}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#0E5A6A] text-white active:bg-[#137A8C] transition-colors whitespace-nowrap min-h-[44px]"
        >
          <Calendar className="w-4 h-4 text-[#BAE6FD] shrink-0" aria-hidden="true" />
          <span>Book Now</span>
        </button>

        <a
          href={buildWhatsAppUrl(BUSINESS_CONFIG.whatsappPresets.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#E4E4E7] active:bg-[#191B22] transition-colors whitespace-nowrap min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
