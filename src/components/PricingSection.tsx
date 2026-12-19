import React, { useState } from 'react';
import { Info, Monitor, Gamepad2, CupSoda } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  CYBER_PRICING_CONFIG,
  GAMING_PRICING_CONFIG,
  REFRESHMENTS_PRICING_CONFIG,
} from '../config/business';
import { WhatsAppButton } from './WhatsAppButton';
import { SpotlightPanel } from './SpotlightPanel';
import { PricingCalculator } from './PricingCalculator';

type RateScope = 'all' | 'cyber' | 'gaming' | 'refreshments';

export const PricingSection: React.FC = () => {
  const [scope, setScope] = useState<RateScope>('all');

  return (
    <section className="py-14 lg:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#2A2D37] animate-forge-rise">
          <div className="lg:col-span-8">
            <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
              Verified Rate Guide (KES)
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Service, Gaming &amp; Refreshment Pricing
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
              Clear pricing in Kenyan Shillings (KES) across printing, photocopying, scanning, binding, lamination, passport photos, CVs, type setting, internet browsing, eCitizen &amp; school applications, stationery, FC25–FC27, GTA V, Call of Duty, car driving simulations, Virtual Reality, and lounge refreshments.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <WhatsAppButton
              message={BUSINESS_CONFIG.whatsappPresets.general}
              label="Confirm Custom Quote"
              variant="primary"
              size="lg"
            />
          </div>
        </div>

        {/* Interactive Filter Switcher + Accuracy Notice */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter pricing ledger"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111216] border border-[#2A2D37] self-start"
          >
            {(
              [
                { id: 'all', label: 'All Rate Ledgers' },
                { id: 'cyber', label: 'Cyber & Stationery' },
                { id: 'gaming', label: 'Gaming & Simulators' },
                { id: 'refreshments', label: 'Refreshments' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={scope === tab.id}
                onClick={() => setScope(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all min-h-[38px] whitespace-nowrap ${
                  scope === tab.id
                    ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                    : 'text-[#A1A1AA] hover:text-white border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#0E5A6A]/18 border border-[#0E5A6A]/55 px-4 py-3 flex items-center gap-3 text-xs text-[#E4E4E7] max-w-xl">
            <Info className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
            <span>
              All published rates are in KES. Custom design quotes &amp; group gaming bookings confirmed via WhatsApp.
            </span>
          </div>
        </div>

        <div
          key={scope}
          className={`grid grid-cols-1 gap-8 animate-card-cascade ${
            scope === 'all' ? 'lg:grid-cols-2' : 'max-w-4xl'
          }`}
        >
          {(scope === 'all' || scope === 'cyber') && (
            <SpotlightPanel className="rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#2A2D37] hover:border-[#7DD3FC]/55 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#2A2D37]">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#191B22] border border-[#0E5A6A] flex items-center justify-center text-[#7DD3FC]">
                      <Monitor className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        Cyber, Print &amp; Stationery
                      </h2>
                      <p className="text-xs text-[#A1A1AA]">
                        Printing, type setting, browsing, portals &amp; stationery
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto mt-4">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#2A2D37] text-xs font-mono text-[#7DD3FC]">
                        <th className="py-2.5 pr-4 font-medium">Service</th>
                        <th className="py-2.5 px-3 font-medium">Unit</th>
                        <th className="py-2.5 pl-3 text-right font-medium">Rate (KES)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2A2D37] text-sm">
                      {CYBER_PRICING_CONFIG.map((row) => (
                        <tr
                          key={row.id}
                          className="hover:bg-[#0E5A6A]/18 transition-colors"
                        >
                          <td className="py-3 pr-4 font-medium text-white">{row.service}</td>
                          <td className="py-3 px-3 text-xs text-[#A1A1AA]">{row.unit}</td>
                          <td className="py-3 pl-3 text-right font-mono tabular-nums text-xs font-semibold text-[#BAE6FD] whitespace-nowrap">
                            {row.priceKsh}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#2A2D37]">
                <WhatsAppButton
                  message={BUSINESS_CONFIG.whatsappPresets.pricingCyber}
                  label="Inquire · Cyber & Print Services"
                  variant="primary"
                  size="md"
                  fullWidth
                />
              </div>
            </SpotlightPanel>
          )}

          {(scope === 'all' || scope === 'gaming') && (
            <SpotlightPanel className="rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/65 hover:border-[#7DD3FC]/55 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#2A2D37]">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#0E5A6A]/45 border border-[#7DD3FC]/45 flex items-center justify-center text-[#BAE6FD]">
                      <Gamepad2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        Gaming &amp; Car Driving Simulators
                      </h2>
                      <p className="text-xs text-[#A1A1AA]">
                        FC25–FC27, GTA V, Call of Duty, WRC 10 &amp; Gran Turismo 7
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto mt-4">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#2A2D37] text-xs font-mono text-[#7DD3FC]">
                        <th className="py-2.5 pr-4 font-medium">Experience</th>
                        <th className="py-2.5 px-3 font-medium">Session</th>
                        <th className="py-2.5 pl-3 text-right font-medium">Rate (KES)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2A2D37] text-sm">
                      {GAMING_PRICING_CONFIG.map((row) => (
                        <tr
                          key={row.id}
                          className="hover:bg-[#0E5A6A]/18 transition-colors"
                        >
                          <td className="py-3 pr-4 font-medium text-white">{row.service}</td>
                          <td className="py-3 px-3 text-xs text-[#A1A1AA]">{row.unit}</td>
                          <td className="py-3 pl-3 text-right font-mono tabular-nums text-xs font-semibold text-[#BAE6FD] whitespace-nowrap">
                            {row.priceKsh}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#2A2D37]">
                <WhatsAppButton
                  message={BUSINESS_CONFIG.whatsappPresets.pricingGaming}
                  label="Book · Gaming & Driving Simulators"
                  variant="secondary"
                  size="md"
                  fullWidth
                />
              </div>
            </SpotlightPanel>
          )}

          {(scope === 'all' || scope === 'refreshments') && (
            <SpotlightPanel
              className={`rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#2A2D37] hover:border-[#7DD3FC]/55 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                scope === 'all' ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#2A2D37]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#0E5A6A]/35 border border-[#7DD3FC]/40 flex items-center justify-center text-[#7DD3FC]">
                    <CupSoda className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Lounge Refreshments
                    </h2>
                    <p className="text-xs text-[#A1A1AA]">
                      Available in-shop while you work, print, or play
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#7DD3FC]">
                  Cold Drinks &amp; Frozen Treats
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {REFRESHMENTS_PRICING_CONFIG.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-[#09090B]/90 border border-[#2A2D37] hover:border-[#7DD3FC]/50 transition-colors p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {item.service}
                      </p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">{item.unit}</p>
                    </div>
                    <p className="font-mono tabular-nums text-sm font-bold text-[#7DD3FC] whitespace-nowrap">
                      {item.priceKsh}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightPanel>
          )}
        </div>

        <PricingCalculator />
      </div>
    </section>
  );
};
