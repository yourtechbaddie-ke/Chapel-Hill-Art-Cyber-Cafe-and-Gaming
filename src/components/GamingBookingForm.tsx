import React, { useState, useEffect } from 'react';
import { CheckCircle2, Copy, AlertCircle, MessageCircle, Info } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { createBooking } from '../services/bookingsService';

interface GamingBookingFormProps {
  preselectedExperience?: string;
}

const EXPERIENCE_OPTIONS = [
  'FC25 (KES 50 / game)',
  'FC26 (KES 60 / game)',
  'FC27 (KES 70 / game)',
  'GTA V (KES 200 ½ hr / KES 400 hr)',
  'Call of Duty (KES 200 ½ hr / KES 400 hr)',
  'WRC 10 Driving Sim (KES 200 ½ hr / KES 400 hr)',
  'Gran Turismo 7 Driving Sim (KES 200 ½ hr / KES 400 hr)',
  'Virtual Reality (KES 500 / hour)',
  'Multiplayer session',
  'Gaming tournament',
  'Other',
];

const SESSION_TYPES = ['Individual', 'Multiplayer', 'Group'];

const DURATION_OPTIONS = [
  'Per game (FC25–FC27)',
  '30 minutes / ½ hour (KES 200)',
  '1 hour (KES 400 Gaming / KES 500 VR)',
  'Custom duration',
];

export const GamingBookingForm: React.FC<GamingBookingFormProps> = ({
  preselectedExperience,
}) => {
  const [experience, setExperience] = useState<string>('FC25 (KES 50 / game)');
  const [sessionType, setSessionType] = useState<string>('Individual');
  const [duration, setDuration] = useState<string>('1 hour (KES 400 Gaming / KES 500 VR)');
  const [customDuration, setCustomDuration] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [additionalRequests, setAdditionalRequests] = useState<string>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [syncWarning, setSyncWarning] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedExperience) {
      const normalized =
        preselectedExperience === 'PlayStation 5'
          ? 'FC25 (KES 50 / game)'
          : preselectedExperience === 'Grand Theft Auto V'
          ? 'GTA V (KES 200 ½ hr / KES 400 hr)'
          : preselectedExperience === 'Call of Duty'
          ? 'Call of Duty (KES 200 ½ hr / KES 400 hr)'
          : preselectedExperience === 'Car Driving Simulation'
          ? 'WRC 10 Driving Sim (KES 200 ½ hr / KES 400 hr)'
          : preselectedExperience === 'Virtual Reality'
          ? 'Virtual Reality (KES 500 / hour)'
          : EXPERIENCE_OPTIONS.includes(preselectedExperience)
          ? preselectedExperience
          : 'Other';
      setExperience(normalized);
    }
  }, [preselectedExperience]);

  const cleanedPhone = customerPhone.replace(/[\s()-]/g, '');

  const finalDuration =
    duration === 'Custom duration' ? `Custom (${customDuration.trim()})` : duration;

  const liveLines = [
    'Hello Chapel Hill! I would like to request a gaming session inquiry:',
    `• Experience: ${experience}`,
    `• Session Type: ${sessionType}`,
    `• Preferred Duration: ${finalDuration}`,
    `• Preferred Date: ${preferredDate}`,
    `• Preferred Time: ${preferredTime}`,
    `• Name: ${customerName.trim()}`,
    `• Phone: ${customerPhone.trim()}`,
  ];
  if (additionalRequests.trim()) {
    liveLines.push(`• Additional Notes: ${additionalRequests.trim()}`);
  }
  liveLines.push('Please confirm availability and current rates.');

  const liveWhatsappMessage = liveLines.join('\n');

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name (at least 2 characters).';
    }
    if (!cleanedPhone || !/^\+?\d{9,15}$/.test(cleanedPhone)) {
      nextErrors.customerPhone = 'Please enter a valid phone or WhatsApp number (9–15 digits).';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }
    if (duration === 'Custom duration' && !customDuration.trim()) {
      nextErrors.customDuration = 'Please specify your custom session duration.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setPreparedMessage(null);
      setReferenceCode(null);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setSyncWarning(null);
    setCopied(false);

    try {
      const saved = await createBooking({
        bookingType: 'gaming',
        customerName: customerName.trim(),
        contactChannel: customerPhone.trim(),
        serviceRequested: experience,
        preferredDate,
        sessionDetails: `${sessionType} · ${finalDuration} · ${preferredTime}`,
        notes: additionalRequests.trim() || undefined,
      });
      setReferenceCode(saved.referenceCode);
      setPreparedMessage(
        `${liveWhatsappMessage}\n• Slot Reference: ${saved.referenceCode}`
      );
    } catch {
      setReferenceCode(null);
      setSyncWarning(
        'Cloud backup is temporarily unavailable, but your WhatsApp inquiry is ready below.'
      );
      setPreparedMessage(liveWhatsappMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      id="gaming-inquiry-form"
      className="rounded-2xl bg-[#111216] border border-[#0E5A6A]/55 p-6 sm:p-8 lg:p-10 forge-shadow"
    >
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-mono text-[#7DD3FC] tracking-wide mb-2">
          Session Availability Inquiry
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Request a Gaming Session
        </h3>
        <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
          Select your preferred game, session style, and time slot below. Submitting prepares your WhatsApp inquiry message so our team can confirm station availability and pricing directly.
        </p>
      </div>

      {/* Explicit confirmation notice */}
      <div className="mb-8 rounded-xl bg-[#0E5A6A]/18 border border-[#0E5A6A]/55 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#E4E4E7]">
        <Info className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-white">Inquiry Notice:</strong> This form prepares a booking request on WhatsApp—it is not an automatic confirmed reservation. Chapel Hill Art Cyber Cafe &amp; Gaming will confirm station availability and rates via WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Preferred gaming experience */}
          <div>
            <label
              htmlFor="gaming-experience"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Preferred Gaming Experience
            </label>
            <select
              id="gaming-experience"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            >
              {EXPERIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Session Type */}
          <div>
            <label
              htmlFor="session-type"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Session Type
            </label>
            <select
              id="session-type"
              value={sessionType}
              onChange={(e) => setSessionType(e.target.value)}
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            >
              {SESSION_TYPES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Duration */}
          <div>
            <label
              htmlFor="preferred-duration"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Preferred Duration
            </label>
            <select
              id="preferred-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {duration === 'Custom duration' && (
            <div className="md:col-span-2 lg:col-span-3">
              <label
                htmlFor="custom-duration"
                className="block text-xs font-semibold text-[#E4E4E7] mb-2"
              >
                Specify Custom Duration
              </label>
              <input
                id="custom-duration"
                type="text"
                value={customDuration}
                onChange={(e) => setCustomDuration(e.target.value)}
                placeholder="e.g. 3 hours for a group of 4"
                className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
              />
              {errors.customDuration && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{errors.customDuration}</span>
                </p>
              )}
            </div>
          )}

          {/* Preferred Date */}
          <div>
            <label
              htmlFor="preferred-date"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Preferred Date
            </label>
            <input
              id="preferred-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            />
            {errors.preferredDate && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{errors.preferredDate}</span>
              </p>
            )}
          </div>

          {/* Preferred Time */}
          <div>
            <label
              htmlFor="preferred-time"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Preferred Time (Mon–Sat 8–8, Sun 2–8)
            </label>
            <input
              id="preferred-time"
              type="time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            />
            {errors.preferredTime && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{errors.preferredTime}</span>
              </p>
            )}
          </div>

          {/* Customer Name */}
          <div>
            <label
              htmlFor="customer-name"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Your Name
            </label>
            <input
              id="customer-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Brian Kamau"
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            />
            {errors.customerName && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{errors.customerName}</span>
              </p>
            )}
          </div>

          {/* Customer Phone */}
          <div className="md:col-span-2 lg:col-span-1">
            <label
              htmlFor="customer-phone"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Your Phone / WhatsApp Number
            </label>
            <input
              id="customer-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="e.g. 0712 345 678"
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            />
            {errors.customerPhone && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{errors.customerPhone}</span>
              </p>
            )}
          </div>

          {/* Additional Requests */}
          <div className="md:col-span-2">
            <label
              htmlFor="additional-requests"
              className="block text-xs font-semibold text-[#E4E4E7] mb-2"
            >
              Additional Requests (Optional)
            </label>
            <input
              id="additional-requests"
              type="text"
              value={additionalRequests}
              onChange={(e) => setAdditionalRequests(e.target.value)}
              placeholder="Specific game title, number of controllers, or tournament question..."
              className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] disabled:opacity-60 text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all active:scale-[0.98] min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            <MessageCircle className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
            <span>
              {isSubmitting ? 'Saving Slot Request...' : 'Save Slot & Prepare WhatsApp'}
            </span>
          </button>
        </div>
      </form>

      {/* Prepared Inquiry Preview */}
      {preparedMessage && (
        <div
          role="status"
          className="mt-8 animate-forge-rise rounded-xl bg-[#09090B] border border-[#7DD3FC]/55 p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#7DD3FC]">
                <CheckCircle2 className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                <span>
                  {referenceCode
                    ? `Slot Saved to Lounge Desk · Ref ${referenceCode}`
                    : 'WhatsApp Inquiry Prepared — Awaiting Confirmation in Chat'}
                </span>
              </div>
              {syncWarning && (
                <p className="text-[11px] text-amber-300">{syncWarning}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191B22] border border-[#2A2D37] text-xs text-[#E4E4E7] hover:text-white min-h-[38px]"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy Message'}</span>
              </button>
              <a
                href={buildWhatsAppUrl(preparedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-xs font-semibold text-white border border-[#7DD3FC]/45 min-h-[38px]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#BAE6FD]" aria-hidden="true" />
                <span>Open WhatsApp Now</span>
              </a>
            </div>
          </div>

          <pre className="text-xs text-[#E4E4E7] font-mono whitespace-pre-wrap leading-relaxed bg-[#111216] p-4 rounded-lg border border-[#2A2D37]">
            {preparedMessage}
          </pre>
        </div>
      )}
    </div>
  );
};
