import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Plus,
  Minus,
  RotateCcw,
  MessageCircle,
  Copy,
  Check,
  Monitor,
  Gamepad2,
  CupSoda,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpotlightPanel } from './SpotlightPanel';

type CalcCategory = 'cyber' | 'gaming' | 'refreshments';

interface CalcCatalogItem {
  id: string;
  category: CalcCategory;
  label: string;
  unitLabel: string;
  priceMin: number;
  priceMax: number;
  step?: number;
}

const CALCULATOR_ITEMS: CalcCatalogItem[] = [
  // Cyber, Print & Stationery
  { id: 'calc-print-bw', category: 'cyber', label: 'Print — Black & White', unitLabel: 'KES 10 / page', priceMin: 10, priceMax: 10 },
  { id: 'calc-print-col', category: 'cyber', label: 'Print — Colored', unitLabel: 'KES 20 / page', priceMin: 20, priceMax: 20 },
  { id: 'calc-copy-bw', category: 'cyber', label: 'Photocopy — Black & White', unitLabel: 'KES 10 / page', priceMin: 10, priceMax: 10 },
  { id: 'calc-copy-col', category: 'cyber', label: 'Photocopy — Colored', unitLabel: 'KES 20 / page', priceMin: 20, priceMax: 20 },
  { id: 'calc-scan', category: 'cyber', label: 'Document Scanning', unitLabel: 'KES 20 / page', priceMin: 20, priceMax: 20 },
  { id: 'calc-typeset', category: 'cyber', label: 'Type Setting', unitLabel: 'KES 30 / page', priceMin: 30, priceMax: 30 },
  { id: 'calc-binding', category: 'cyber', label: 'Document Binding', unitLabel: 'KES 100 / doc', priceMin: 100, priceMax: 100 },
  { id: 'calc-lam-id', category: 'cyber', label: 'Lamination — ID Card', unitLabel: 'KES 50 / card', priceMin: 50, priceMax: 50 },
  { id: 'calc-lam-a4', category: 'cyber', label: 'Lamination — A4 Page', unitLabel: 'KES 100 / page', priceMin: 100, priceMax: 100 },
  { id: 'calc-passport-photo', category: 'cyber', label: 'Passport Photo', unitLabel: 'KES 50 / photo', priceMin: 50, priceMax: 50 },
  { id: 'calc-cv-basic', category: 'cyber', label: 'CV Creation — Basic', unitLabel: 'KES 100', priceMin: 100, priceMax: 100 },
  { id: 'calc-cv-std', category: 'cyber', label: 'CV Creation — Standard', unitLabel: 'KES 150', priceMin: 150, priceMax: 150 },
  { id: 'calc-browse', category: 'cyber', label: 'Internet Browsing (Mins)', unitLabel: 'KES 2 / min', priceMin: 2, priceMax: 2, step: 15 },
  { id: 'calc-ecitizen', category: 'cyber', label: 'eCitizen Service', unitLabel: 'KES 200 – 500', priceMin: 200, priceMax: 500 },
  { id: 'calc-school', category: 'cyber', label: 'School Application', unitLabel: 'KES 600', priceMin: 600, priceMax: 600 },
  { id: 'calc-stationery', category: 'cyber', label: 'Stationery (Pen / Pencil)', unitLabel: 'KES 10 – 30', priceMin: 10, priceMax: 30 },

  // Gaming & Simulators
  { id: 'calc-fc25', category: 'gaming', label: 'PS5 · FC25 Match', unitLabel: 'KES 50 / game', priceMin: 50, priceMax: 50 },
  { id: 'calc-fc26', category: 'gaming', label: 'PS5 · FC26 Match', unitLabel: 'KES 60 / game', priceMin: 60, priceMax: 60 },
  { id: 'calc-fc27', category: 'gaming', label: 'PS5 · FC27 Match', unitLabel: 'KES 70 / game', priceMin: 70, priceMax: 70 },
  { id: 'calc-mission-30', category: 'gaming', label: 'GTA V / Call of Duty (½ Hr)', unitLabel: 'KES 200 / 30 min', priceMin: 200, priceMax: 200 },
  { id: 'calc-mission-60', category: 'gaming', label: 'GTA V / Call of Duty (1 Hr)', unitLabel: 'KES 400 / hour', priceMin: 400, priceMax: 400 },
  { id: 'calc-sim-30', category: 'gaming', label: 'WRC 10 / GT7 Sim (½ Hr)', unitLabel: 'KES 200 / 30 min', priceMin: 200, priceMax: 200 },
  { id: 'calc-sim-60', category: 'gaming', label: 'WRC 10 / GT7 Sim (1 Hr)', unitLabel: 'KES 400 / hour', priceMin: 400, priceMax: 400 },
  { id: 'calc-vr-60', category: 'gaming', label: 'Virtual Reality (VR · 1 Hr)', unitLabel: 'KES 500 / hour', priceMin: 500, priceMax: 500 },

  // Refreshments
  { id: 'calc-soda', category: 'refreshments', label: 'Chilled Soda', unitLabel: 'KES 60 – 80', priceMin: 60, priceMax: 80 },
  { id: 'calc-icecream', category: 'refreshments', label: 'Ice-cream', unitLabel: 'KES 100', priceMin: 100, priceMax: 100 },
  { id: 'calc-icepop', category: 'refreshments', label: 'Ice Pop', unitLabel: 'KES 20', priceMin: 20, priceMax: 20 },
];

const CATEGORY_TABS: { id: CalcCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'cyber', label: 'Cyber & Print', icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" /> },
  { id: 'gaming', label: 'Gaming & Sim', icon: <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" /> },
  { id: 'refreshments', label: 'Refreshments', icon: <CupSoda className="w-3.5 h-3.5" aria-hidden="true" /> },
];

function formatKesRange(min: number, max: number): string {
  if (min === max) {
    return `KES ${min.toLocaleString('en-KE')}`;
  }
  return `KES ${min.toLocaleString('en-KE')} – ${max.toLocaleString('en-KE')}`;
}

export const PricingCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalcCategory>('cyber');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  const updateQty = (id: string, nextVal: number) => {
    const safe = Math.max(0, Math.min(999, Math.round(nextVal)));
    setQuantities((prev) => {
      if (safe === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: safe };
    });
  };

  const visibleItems = useMemo(
    () => CALCULATOR_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const selectedLines = useMemo(() => {
    return CALCULATOR_ITEMS.filter((item) => (quantities[item.id] || 0) > 0).map(
      (item) => {
        const qty = quantities[item.id];
        return {
          ...item,
          qty,
          lineMin: qty * item.priceMin,
          lineMax: qty * item.priceMax,
        };
      }
    );
  }, [quantities]);

  const { totalMin, totalMax } = useMemo(() => {
    return selectedLines.reduce(
      (acc, line) => ({
        totalMin: acc.totalMin + line.lineMin,
        totalMax: acc.totalMax + line.lineMax,
      }),
      { totalMin: 0, totalMax: 0 }
    );
  }, [selectedLines]);

  const whatsappSummary = useMemo(() => {
    if (selectedLines.length === 0) {
      return BUSINESS_CONFIG.whatsappPresets.general;
    }
    const lines = [
      `Hello ${BUSINESS_CONFIG.name}! Here is my estimated order from your KES Calculator:`,
      ...selectedLines.map(
        (line) =>
          `• ${line.label} x${line.qty} = ${formatKesRange(line.lineMin, line.lineMax)}`
      ),
      `Estimated Total: ${formatKesRange(totalMin, totalMax)}`,
      'Please confirm availability and final total at Tani Park Shop No. 1.',
    ];
    return lines.join('\n');
  }, [selectedLines, totalMin, totalMax]);

  const handleCopy = async () => {
    if (selectedLines.length === 0) return;
    try {
      await navigator.clipboard.writeText(whatsappSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleReset = () => {
    setQuantities({});
    setCopied(false);
  };

  return (
    <div id="kes-price-calculator" className="pt-4">
      <SpotlightPanel className="rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/65 p-6 sm:p-8 lg:p-10 ice-scan-line">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Itemized Selector */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#7DD3FC]">
                <Calculator className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                <span>Interactive KES Cost Estimator</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Calculate Your Visit Total Before You Arrive
              </h2>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Add print pages, lamination, CVs, gaming hours, or cold refreshments to calculate your exact KES estimate and export the breakdown straight to WhatsApp.
              </p>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Calculator service categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#09090B] border border-[#2A2D37]"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const countInTab = CALCULATOR_ITEMS.filter(
                  (i) => i.category === tab.id && (quantities[i.id] || 0) > 0
                ).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap min-h-[38px] ${
                      isActive
                        ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                        : 'text-[#A1A1AA] hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {countInTab > 0 && (
                      <span className="font-mono tabular-nums text-[#BAE6FD]">
                        ({countInTab})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Item Rows */}
            <div className="divide-y divide-[#2A2D37] rounded-xl bg-[#09090B]/90 border border-[#2A2D37]">
              {visibleItems.map((item) => {
                const qty = quantities[item.id] || 0;
                const step = item.step ?? 1;
                return (
                  <div
                    key={item.id}
                    className="px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-[#0E5A6A]/10 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs font-mono text-[#7DD3FC] mt-0.5">
                        {item.unitLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, qty - step)}
                        disabled={qty === 0}
                        aria-label={`Decrease ${item.label}`}
                        className="w-10 h-10 rounded-lg bg-[#111216] hover:bg-[#191B22] disabled:opacity-35 border border-[#2A2D37] text-[#E4E4E7] flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <input
                        type="number"
                        min={0}
                        max={999}
                        aria-label={`${item.label} quantity`}
                        value={qty}
                        onChange={(e) =>
                          updateQty(item.id, Number(e.target.value) || 0)
                        }
                        className="w-14 h-10 rounded-lg bg-[#111216] border border-[#2A2D37] text-center font-mono tabular-nums text-sm font-semibold text-white focus:outline-none focus:border-[#7DD3FC]"
                      />

                      <button
                        type="button"
                        onClick={() => updateQty(item.id, qty + step)}
                        aria-label={`Increase ${item.label}`}
                        className="w-10 h-10 rounded-lg bg-[#0E5A6A]/45 hover:bg-[#0E5A6A] border border-[#7DD3FC]/40 text-white flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Receipt & WhatsApp Export */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#09090B]/95 border border-[#2A2D37] p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#2A2D37]">
              <div>
                <p className="text-xs font-mono text-[#7DD3FC]">Your Estimate Summary</p>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  Itemized KES Breakdown
                </h3>
              </div>
              {selectedLines.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191B22] hover:bg-[#2A2D37] border border-[#2A2D37] text-xs text-[#E4E4E7] min-h-[34px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {selectedLines.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm font-medium text-white">No items added yet</p>
                <p className="text-xs text-[#A1A1AA] max-w-xs mx-auto leading-relaxed">
                  Use the + buttons on the left to add print pages, binding, PS5 matches, VR hours, or refreshments.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#2A2D37] max-h-72 overflow-y-auto pr-1">
                {selectedLines.map((line) => (
                  <li
                    key={line.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate">{line.label}</p>
                      <p className="font-mono text-[#A1A1AA]">Qty: {line.qty}</p>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-[#BAE6FD] whitespace-nowrap">
                      {formatKesRange(line.lineMin, line.lineMax)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="pt-4 border-t border-[#2A2D37] space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#A1A1AA]">Estimated Total</span>
                <span className="font-display text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#7DD3FC]">
                  {formatKesRange(totalMin, totalMax)}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                  <span>Send Estimate to WhatsApp</span>
                </a>

                {selectedLines.length > 0 && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#111216] hover:bg-[#191B22] border border-[#2A2D37] text-xs font-semibold text-[#E4E4E7] hover:text-white transition-colors min-h-[42px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Estimate Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Breakdown</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </SpotlightPanel>
    </div>
  );
};
