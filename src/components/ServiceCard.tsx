import React from 'react';
import {
  Monitor,
  Globe,
  Keyboard,
  FileText,
  Briefcase,
  AlignLeft,
  Search,
  Mail,
  Download,
  Upload,
  Presentation,
  FileCode,
  KeyRound,
  Table,
  Printer,
  Palette,
  Copy,
  ScanLine,
  BookOpen,
  Layers,
  Camera,
  Landmark,
  Receipt,
  GraduationCap,
  HeartHandshake,
  FileCheck,
  School,
  BookMarked,
  ClipboardCheck,
  FormInput,
  PenTool,
  CreditCard,
  Image,
  FileImage,
  Sparkles,
  Shapes,
  Megaphone,
  DownloadCloud,
  Wrench,
  Compass,
  FolderSync,
  Settings,
  ShieldCheck,
  ShoppingBag,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { ServiceItem } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const ICON_MAP: Record<string, LucideIcon> = {
  Monitor,
  Globe,
  Keyboard,
  FileText,
  Briefcase,
  AlignLeft,
  Search,
  Mail,
  Download,
  Upload,
  Presentation,
  FileCode,
  KeyRound,
  Table,
  Printer,
  Palette,
  Copy,
  ScanLine,
  BookOpen,
  Layers,
  Camera,
  Landmark,
  Receipt,
  GraduationCap,
  HeartHandshake,
  FileCheck,
  School,
  BookMarked,
  ClipboardCheck,
  FormInput,
  PenTool,
  CreditCard,
  Image,
  FileImage,
  Sparkles,
  Shapes,
  Megaphone,
  DownloadCloud,
  Wrench,
  Compass,
  FolderSync,
  Settings,
  ShieldCheck,
  ShoppingBag,
};

interface ServiceCardProps {
  service: ServiceItem;
  accentTeal?: boolean;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  accentTeal = false,
  index = 0,
}) => {
  const IconComponent = ICON_MAP[service.icon] || FileText;

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 28, 280)}ms` }}
      className="animate-card-cascade group rounded-xl bg-[#111216] border border-[#2A2D37] hover:border-[#7DD3FC]/60 hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col justify-between gap-4 forge-shadow"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 transition-transform duration-200 group-hover:scale-105 ${
              accentTeal
                ? 'bg-[#0E5A6A]/45 border-[#7DD3FC]/45 text-[#BAE6FD]'
                : 'bg-[#191B22] border-[#0E5A6A]/70 group-hover:border-[#7DD3FC]/60 text-[#7DD3FC]'
            }`}
          >
            <IconComponent className="w-5 h-5" aria-hidden="true" />
          </div>
          <span
            className={`text-[11px] font-mono transition-colors ${
              service.priceLabel
                ? 'text-[#7DD3FC] font-semibold'
                : 'text-[#A1A1AA] group-hover:text-[#7DD3FC]'
            }`}
          >
            {service.priceLabel || 'Desk & WhatsApp'}
          </span>
        </div>
        <h3 className="font-display text-base font-bold text-white leading-snug mb-1.5">
          {service.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="pt-3 border-t border-[#2A2D37]">
        <a
          href={buildWhatsAppUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] hover:text-[#7DD3FC] transition-colors min-h-[36px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
          <span>Inquire via WhatsApp</span>
        </a>
      </div>
    </article>
  );
};
