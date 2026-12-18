import { BUSINESS_CONFIG } from '../config/business';

export function buildWhatsAppUrl(message?: string): string {
  const base = BUSINESS_CONFIG.contact.whatsappBaseUrl;
  const text = message || BUSINESS_CONFIG.whatsappPresets.general;
  return `${base}?text=${encodeURIComponent(text)}`;
}
