import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, NAV_ITEMS, PageId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/82 backdrop-blur-xl border-b border-[#2A2D37] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.95)]">
      {/* Subtle Top Machined Rim Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/30 to-transparent"
      />
      {/* Kinetic Scroll Progress Beam */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#0E5A6A] via-[#7DD3FC] to-[#BAE6FD] transition-transform duration-100 ease-out"
      />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-5 xl:gap-8">
        {/* Zone 1: Logo Emblem + Strict Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-[calc(100vw-72px)] sm:max-w-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-lg"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden border border-[#7DD3FC]/55 group-hover:border-[#7DD3FC] bg-[#202428] shrink-0 shadow-[0_0_16px_-4px_rgba(125,211,252,0.4)] transition-colors">
            <SmartImage
              src={BUSINESS_CONFIG.assets.logo}
              alt="Chapel Hill Art Cyber Cafe & Gaming logo"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
              eager
            />
          </span>
          <span className="font-display text-[11.5px] min-[380px]:text-[12.5px] sm:text-[15px] lg:text-[15px] xl:text-[17px] font-bold tracking-tight text-white group-hover:text-[#7DD3FC] transition-colors whitespace-nowrap truncate">
            {BUSINESS_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[12px] xl:text-[13px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded ${
                  isActive
                    ? 'text-[#7DD3FC]'
                    : 'text-[#E4E4E7]/85 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#0E5A6A] via-[#7DD3FC] to-[#0E5A6A] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(BUSINESS_CONFIG.whatsappPresets.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 sheen-hover transition-all active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#BAE6FD]" aria-hidden="true" />
            <span>Chat With Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#191B22] border border-[#2A2D37] text-[#E4E4E7] hover:text-white hover:border-[#7DD3FC]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden animate-forge-rise bg-[#111216]/98 backdrop-blur-md border-b border-[#2A2D37] px-4 py-5"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                    isActive
                      ? 'bg-[#0E5A6A]/35 text-[#7DD3FC] border border-[#7DD3FC]/40'
                      : 'text-[#E4E4E7] hover:bg-[#191B22] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-mono text-[#7DD3FC]">Active</span>}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#2A2D37] flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl(BUSINESS_CONFIG.whatsappPresets.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/40 transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <div className="text-xs text-[#A1A1AA] text-center">
              {BUSINESS_CONFIG.address.full} · {BUSINESS_CONFIG.contact.phoneDisplay}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
