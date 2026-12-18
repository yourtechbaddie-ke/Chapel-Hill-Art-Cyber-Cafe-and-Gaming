import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  fullWidth?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label = 'Chat on WhatsApp',
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth = false,
}) => {
  const href = buildWhatsAppUrl(message);

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs min-h-[40px]',
    md: 'px-5 py-2.5 text-sm min-h-[44px]',
    lg: 'px-6 py-3.5 text-sm min-h-[48px]',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#0E5A6A] hover:bg-[#137A8C] text-white font-semibold border border-[#7DD3FC]/45 sheen-hover forge-shadow',
    secondary:
      'bg-[#191B22] hover:bg-[#0E5A6A]/50 text-[#BAE6FD] hover:text-white border border-[#0E5A6A] hover:border-[#7DD3FC]/65 sheen-hover',
    outline:
      'bg-[#111216]/90 hover:bg-[#191B22] text-[#E4E4E7] hover:text-[#7DD3FC] border border-[#2A2D37] hover:border-[#7DD3FC]/60',
    subtle:
      'bg-transparent hover:bg-[#0E5A6A]/25 text-[#7DD3FC] hover:text-white border border-transparent hover:border-[#0E5A6A]',
  }[variant];

  const iconColor = variant === 'primary' ? 'text-[#BAE6FD]' : 'text-[#7DD3FC]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${sizeClasses} ${variantClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <MessageCircle className={`w-4 h-4 shrink-0 ${iconColor}`} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
};
