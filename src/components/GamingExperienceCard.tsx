import React from 'react';
import { CalendarClock } from 'lucide-react';
import { GamingExperience } from '../config/business';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';
import { SpotlightPanel } from './SpotlightPanel';

interface GamingExperienceCardProps {
  experience: GamingExperience;
  featured?: boolean;
  onSelectForBooking: (experienceName: string) => void;
}

export const GamingExperienceCard: React.FC<GamingExperienceCardProps> = ({
  experience,
  featured = false,
  onSelectForBooking,
}) => {
  const topAnchored =
    experience.id === 'gta-v' || experience.id === 'call-of-duty';

  return (
    <SpotlightPanel
      className={`group rounded-2xl overflow-hidden bg-[#111216] border border-[#2A2D37] hover:border-[#7DD3FC]/65 hover:-translate-y-1 transition-all duration-300 flex flex-col forge-shadow ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#09090B] ${
          featured ? 'lg:col-span-7 min-h-[260px] lg:min-h-[360px]' : 'h-64'
        }`}
      >
        <SmartImage
          src={experience.image}
          alt={experience.imageAlt}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${
            experience.id === 'call-of-duty'
              ? 'object-[50%_18%]'
              : experience.id === 'driving-simulation'
              ? 'object-[50%_42%]'
              : topAnchored
              ? 'object-top'
              : 'object-center'
          }`}
          containerClassName="w-full h-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#111216]/85"
        />
      </div>

      <div
        className={`relative z-10 p-6 sm:p-7 flex flex-col justify-between gap-5 ${
          featured ? 'lg:col-span-5' : 'flex-1'
        }`}
      >
        <div className="space-y-3">
          <p className="text-[11px] sm:text-xs font-mono text-[#7DD3FC] leading-snug tracking-tight break-words">
            {experience.badgeLabel} · {experience.tagline}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {experience.name}
          </h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            {experience.description}
          </p>
          <p className="text-xs text-[#E4E4E7]/85 pt-1">
            {experience.highlights.join(' · ')}
          </p>
        </div>

        <div className="pt-4 border-t border-[#2A2D37] flex flex-wrap items-center gap-3">
          <WhatsAppButton
            message={experience.whatsappMessage}
            label="Ask Availability"
            variant="primary"
            size="sm"
          />
          <button
            type="button"
            onClick={() => onSelectForBooking(experience.name)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/45 border border-[#2A2D37] hover:border-[#7DD3FC]/50 text-xs font-semibold text-[#E4E4E7] hover:text-white transition-all active:scale-[0.98] min-h-[40px]"
          >
            <CalendarClock className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Request Session</span>
          </button>
        </div>
      </div>
    </SpotlightPanel>
  );
};
