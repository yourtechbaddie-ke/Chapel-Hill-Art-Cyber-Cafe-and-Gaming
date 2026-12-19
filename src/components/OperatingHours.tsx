import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { getNairobiOperatingStatus, NairobiStatus } from '../utils/hours';

interface OperatingHoursProps {
  compact?: boolean;
}

export const OperatingHours: React.FC<OperatingHoursProps> = ({ compact = false }) => {
  const [status, setStatus] = useState<NairobiStatus>(() => getNairobiOperatingStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getNairobiOperatingStatus());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl bg-[#111216] border border-[#2A2D37] p-6 sm:p-7 forge-shadow h-full">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#2A2D37]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#7DD3FC] mb-1">
            <Clock className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Africa/Nairobi (EAT · UTC+3)</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white">Operating Hours</h3>
        </div>

        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${
            status.isOpen
              ? 'bg-[#0E5A6A]/35 border-[#7DD3FC]/50 text-white'
              : 'bg-[#09090B] border-[#2A2D37] text-[#A1A1AA]'
          }`}
        >
          {status.isOpen ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
          ) : (
            <XCircle className="w-3.5 h-3.5 text-[#A1A1AA]" aria-hidden="true" />
          )}
          <span>{status.statusText}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#BAE6FD]">{status.currentTimeFormatted}</span>
        </div>
      </div>

      <p className="text-xs text-[#A1A1AA] mt-4 mb-4">
        Today ({status.currentDayName}): <span className="font-medium text-white">{status.subText}</span>
      </p>

      {!compact ? (
        <dl className="divide-y divide-[#2A2D37]">
          {BUSINESS_CONFIG.operatingHours.map((entry) => {
            const isToday = entry.day === status.currentDayName;
            return (
              <div
                key={entry.day}
                className={`flex items-center justify-between py-2.5 text-sm ${
                  isToday ? 'text-white font-semibold' : 'text-[#A1A1AA]'
                }`}
              >
                <dt className="flex items-center gap-2">
                  <span>{entry.day}</span>
                  {isToday && (
                    <span className="text-xs font-normal text-[#7DD3FC]">(Today)</span>
                  )}
                </dt>
                <dd className="font-mono tabular-nums text-xs sm:text-sm text-[#BAE6FD]">
                  {entry.label}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <div className="space-y-2 text-sm text-[#E4E4E7]">
          <div className="flex items-center justify-between py-1">
            <span>Monday – Saturday</span>
            <span className="font-mono tabular-nums text-[#7DD3FC]">8:00 AM – 8:00 PM</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span>Sunday</span>
            <span className="font-mono tabular-nums text-[#7DD3FC]">2:00 PM – 8:00 PM</span>
          </div>
        </div>
      )}
    </div>
  );
};
