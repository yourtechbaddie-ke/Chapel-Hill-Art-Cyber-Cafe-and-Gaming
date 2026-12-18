import React, { useState, useEffect } from 'react';
import { PageId, ServiceDivision, BUSINESS_CONFIG } from './config/business';
import { Header } from './components/Header';
import { HomeSection } from './components/HomeSection';
import { AllServicesPage } from './components/AllServicesPage';
import { PricingSection } from './components/PricingSection';
import { Gallery } from './components/Gallery';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ReviewsPage } from './components/ReviewsPage';
import { Footer } from './components/Footer';
import { AmbientFieldCanvas } from './components/AmbientFieldCanvas';
import { CursorAura } from './components/CursorAura';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageBackdrop } from './components/PageBackdrop';
import { MobileStickyBar } from './components/MobileStickyBar';

const VALID_PAGES: PageId[] = [
  'home',
  'services',
  'pricing',
  'gallery',
  'reviews',
  'about',
  'contact',
];

const PAGE_TITLES: Record<PageId, string> = {
  home: `${BUSINESS_CONFIG.name} | Katani, Machakos`,
  services: `All Services — Cyber, Creative & Gaming | ${BUSINESS_CONFIG.name}`,
  pricing: `Pricing Guide (KES) | ${BUSINESS_CONFIG.name}`,
  gallery: `Photo Gallery | ${BUSINESS_CONFIG.name}`,
  reviews: `Customer Reviews | ${BUSINESS_CONFIG.name}`,
  about: `About Us | ${BUSINESS_CONFIG.name}`,
  contact: `Contact & Location | ${BUSINESS_CONFIG.name}`,
};

function parseHashState(): { page: PageId; division: ServiceDivision | null } {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'cyber-services') return { page: 'services', division: 'cyber' };
  if (hash === 'creative-services') return { page: 'services', division: 'creative' };
  if (hash === 'gaming') return { page: 'services', division: 'gaming' };
  if (VALID_PAGES.includes(hash as PageId)) {
    return { page: hash as PageId, division: null };
  }
  return { page: 'home', division: null };
}

export default function App() {
  const initial = parseHashState();
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [targetDivision, setTargetDivision] = useState<ServiceDivision | null>(
    initial.division
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashState();
      setActivePage(next.page);
      setTargetDivision(next.division);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (page: PageId, division?: ServiceDivision) => {
    setActivePage(page);
    setTargetDivision(division ?? null);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (!division) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuickBook = () => {
    const existingForm =
      document.getElementById('gaming-inquiry-form') ||
      document.getElementById('contact-booking-form') ||
      document.getElementById('service-booking-form');

    if (existingForm) {
      existingForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    setActivePage('contact');
    setTargetDivision(null);
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
    window.setTimeout(() => {
      const target =
        document.getElementById('contact-booking-form') ||
        document.getElementById('service-booking-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
  };

  return (
    <ErrorBoundary>
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <div
        className={`obsidian-satin relative min-h-screen flex flex-col text-[#E4E4E7] pb-14 md:pb-0 ${
          activePage === 'home' ? 'bg-[#09090B]' : 'bg-transparent'
        }`}
      >
        <PageBackdrop activePage={activePage} />
        <AmbientFieldCanvas />
        <CursorAura />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0E5A6A] focus:text-white"
        >
          Skip to main content
        </a>

        <Header activePage={activePage} onNavigate={handleNavigate} />

        <main id="main-content" className="relative z-10 flex-1">
          <div key={activePage} className="animate-page-enter">
            {activePage === 'home' && <HomeSection onNavigate={handleNavigate} />}
            {activePage === 'services' && (
              <AllServicesPage initialDivision={targetDivision} />
            )}
            {activePage === 'pricing' && <PricingSection />}
            {activePage === 'gallery' && <Gallery />}
            {activePage === 'reviews' && <ReviewsPage />}
            {activePage === 'about' && <AboutSection onNavigate={handleNavigate} />}
            {activePage === 'contact' && <ContactSection />}
          </div>
        </main>

        <div className="relative z-10">
          <Footer onNavigate={handleNavigate} />
        </div>

        <MobileStickyBar
          activePage={activePage}
          onNavigate={handleNavigate}
          onQuickBook={handleQuickBook}
        />
      </div>
    </ErrorBoundary>
  );
}
