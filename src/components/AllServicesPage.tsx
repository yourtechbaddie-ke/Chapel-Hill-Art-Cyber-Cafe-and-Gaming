import React, { useEffect, useState } from 'react';
import { Monitor, PenTool, Gamepad2, Layers } from 'lucide-react';
import { BUSINESS_CONFIG, ServiceDivision } from '../config/business';
import { ServicesSection } from './ServicesSection';
import { CreativeServicesSection } from './CreativeServicesSection';
import { GamingShowcase } from './GamingShowcase';
import { ForgeAtmosphere } from './ForgeAtmosphere';
import { KineticRibbon } from './KineticRibbon';

interface AllServicesPageProps {
  initialDivision?: ServiceDivision | null;
}

type DivisionTab = ServiceDivision | 'all';

const DIVISION_TABS: {
  id: DivisionTab;
  label: string;
  count: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'cyber',
    label: '01 · Cyber & Print',
    count: '44',
    icon: <Monitor className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'creative',
    label: '02 · Creative Studio',
    count: '07',
    icon: <PenTool className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'gaming',
    label: '03 · Gaming & Tournaments',
    count: '5+',
    icon: <Gamepad2 className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: 'all',
    label: 'View All Divisions',
    count: 'All',
    icon: <Layers className="w-4 h-4" aria-hidden="true" />,
  },
];

export const AllServicesPage: React.FC<AllServicesPageProps> = ({ initialDivision }) => {
  const [activeTab, setActiveTab] = useState<DivisionTab>(
    initialDivision ?? 'cyber'
  );

  useEffect(() => {
    if (initialDivision) {
      setActiveTab(initialDivision);
    }
  }, [initialDivision]);

  const handleSelectTab = (tab: DivisionTab) => {
    setActiveTab(tab);
    const anchor = document.getElementById('services-tab-bar');
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative bg-transparent">
      {/* Unified Services Master Hero Banner */}
      <div className="relative overflow-hidden bg-[#09090B]/45 forge-grid-bg border-b border-[#2A2D37]">
        <ForgeAtmosphere variant="studio" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4 animate-forge-rise">
              <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
                {BUSINESS_CONFIG.name} · Complete Offerings Directory
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.1rem] font-bold text-white tracking-tight leading-[1.08] text-balance">
                Every Cyber, Creative &amp; Gaming Service{' '}
                <span className="bg-gradient-to-r from-[#7DD3FC] via-[#BAE6FD] to-[#137A8C] bg-clip-text text-transparent">
                  in One Place.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
                Switch effortlessly between our Cyber &amp; Document Suite, Creative &amp; Print Studio, and Gaming Lounge &amp; Tournaments Hub using the division tabs below.
              </p>
            </div>

            {/* Quick Summary KPI Strip */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 animate-forge-rise-delayed">
              <button
                type="button"
                onClick={() => handleSelectTab('cyber')}
                className={`p-3.5 rounded-xl border text-left transition-all min-h-[76px] ${
                  activeTab === 'cyber'
                    ? 'bg-[#0E5A6A]/35 border-[#7DD3FC]/70 text-white'
                    : 'bg-[#111216] border-[#2A2D37] text-[#E4E4E7] hover:border-[#7DD3FC]/50'
                }`}
              >
                <p className="font-mono text-lg font-bold text-[#7DD3FC] tabular-nums">44</p>
                <p className="text-[11px] font-semibold mt-0.5 leading-tight">
                  Cyber &amp; Print
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectTab('creative')}
                className={`p-3.5 rounded-xl border text-left transition-all min-h-[76px] ${
                  activeTab === 'creative'
                    ? 'bg-[#0E5A6A]/35 border-[#7DD3FC]/70 text-white'
                    : 'bg-[#111216] border-[#2A2D37] text-[#E4E4E7] hover:border-[#7DD3FC]/50'
                }`}
              >
                <p className="font-mono text-lg font-bold text-[#7DD3FC] tabular-nums">07</p>
                <p className="text-[11px] font-semibold mt-0.5 leading-tight">
                  Creative Studio
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectTab('gaming')}
                className={`p-3.5 rounded-xl border text-left transition-all min-h-[76px] ${
                  activeTab === 'gaming'
                    ? 'bg-[#0E5A6A]/35 border-[#7DD3FC]/70 text-white'
                    : 'bg-[#111216] border-[#2A2D37] text-[#E4E4E7] hover:border-[#7DD3FC]/50'
                }`}
              >
                <p className="font-mono text-lg font-bold text-[#7DD3FC] tabular-nums">5+</p>
                <p className="text-[11px] font-semibold mt-0.5 leading-tight">
                  Gaming &amp; Cups
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tab Bar (sticky on desktop lg+, normal flow on mobile to preserve 15% mobile sticky cap) */}
      <div
        id="services-tab-bar"
        className="lg:sticky lg:top-16 z-30 bg-[#09090B]/92 backdrop-blur-xl border-b border-[#2A2D37]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div
            role="tablist"
            aria-label="Service divisions"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          >
            {DIVISION_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 min-h-[42px] ${
                    selected
                      ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55 shadow-[0_6px_20px_-8px_rgba(125,211,252,0.5)]'
                      : 'bg-[#111216] text-[#A1A1AA] hover:text-white border border-[#2A2D37] hover:border-[#7DD3FC]/45'
                  }`}
                >
                  <span className={selected ? 'text-[#BAE6FD]' : 'text-[#7DD3FC]'}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <KineticRibbon />

      {/* Focused Division View */}
      <div key={activeTab} className="animate-forge-rise">
        {(activeTab === 'cyber' || activeTab === 'all') && <ServicesSection />}
        {(activeTab === 'creative' || activeTab === 'all') && (
          <CreativeServicesSection />
        )}
        {(activeTab === 'gaming' || activeTab === 'all') && <GamingShowcase />}
      </div>
    </div>
  );
};
