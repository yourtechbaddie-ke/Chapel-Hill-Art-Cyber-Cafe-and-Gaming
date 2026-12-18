import React from 'react';
import { ArrowUp, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, NAV_ITEMS, PageId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SmartImage } from './SmartImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_CONFIG.address.mapSearchQuery
  )}`;

  return (
    <footer className="forge-footer-gradient border-t border-[#0E5A6A]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2A2D37]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-[#7DD3FC]/55 shrink-0 bg-[#1C2125] forge-shadow">
                <SmartImage
                  src={BUSINESS_CONFIG.assets.logo}
                  alt="Chapel Hill Art Cyber Cafe & Gaming logo"
                  className="w-full h-full object-contain"
                  containerClassName="w-full h-full"
                  eager
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white leading-tight">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="text-xs text-[#7DD3FC] mt-0.5">{BUSINESS_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md">
              Cyber café, document &amp; printing services, independent online portal assistance, creative graphic design, and console &amp; VR gaming in Katani, Machakos.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#A1A1AA] hover:text-[#7DD3FC] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Visit &amp; Connect</h3>
            <div className="space-y-3 text-sm text-[#E4E4E7]">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#7DD3FC] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.address.full}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#7DD3FC] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl(BUSINESS_CONFIG.whatsappPresets.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#7DD3FC] hover:text-white font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="pt-2 text-xs text-[#A1A1AA] font-mono tabular-nums space-y-1">
              <p>Mon–Sat: 9:00 AM – 8:00 PM EAT</p>
              <p>Sunday: 2:00 PM – 8:00 PM EAT</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} {BUSINESS_CONFIG.name}. Katani, Machakos, Kenya.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191B22] border border-[#2A2D37] text-[#E4E4E7] hover:text-[#7DD3FC] hover:border-[#7DD3FC]/50 transition-all hover:-translate-y-0.5 min-h-[40px]"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
