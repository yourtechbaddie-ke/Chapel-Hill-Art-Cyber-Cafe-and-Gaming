import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Copy,
  AlertCircle,
  MessageCircle,
  Mail,
  User,
  Briefcase,
  RotateCcw,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  CYBER_SERVICE_CATEGORIES,
} from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { createBooking } from '../services/bookingsService';
import { RevealBlock } from './RevealBlock';
import { SpotlightPanel } from './SpotlightPanel';

interface SubmittedBooking {
  name: string;
  email: string;
  service: string;
  deliveryDate: string;
  notes: string;
  whatsappMessage: string;
  referenceCode?: string;
  syncWarning?: string;
}

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-KE', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const ServiceBookingForm: React.FC<{
  sectionClassName?: string;
  id?: string;
  contained?: boolean;
}> = ({
  sectionClassName = 'py-16 lg:py-22 bg-[#111216]/65 border-b border-[#2A2D37]',
  id = 'service-booking-form',
  contained = false,
}) => {
  const todayIso = useMemo(() => getLocalTodayIso(), []);

  const serviceGroups = useMemo(() => {
    const cyberGroups = CYBER_SERVICE_CATEGORIES.map((category) => ({
      label: category.title,
      options: category.items.map((item) =>
        item.priceLabel ? `${item.name} (${item.priceLabel})` : item.name
      ),
    }));
    const gamingGroup = {
      label: 'Gaming Lounge & Car Driving Simulations',
      options: [
        'FC25 Match (KES 50 / game)',
        'FC26 Match (KES 60 / game)',
        'FC27 Match (KES 70 / game)',
        'GTA V Mission Session (KES 200 ½ hr / KES 400 hr)',
        'Call of Duty Session (KES 200 ½ hr / KES 400 hr)',
        'WRC 10 Car Driving Sim (KES 200 ½ hr / KES 400 hr)',
        'Gran Turismo 7 Driving Sim (KES 200 ½ hr / KES 400 hr)',
        'Virtual Reality Session (KES 500 / hour)',
        'Multiplayer / Group Gaming Package',
      ],
    };
    const shopExtrasGroup = {
      label: 'Stationery & Refreshments',
      options: [
        'Stationery — Pens & Pencils (KES 10 – 30)',
        'Refreshments — Soda (KES 60 – 80) / Ice-cream (KES 100) / Ice Pop (KES 20)',
      ],
    };
    return [
      ...cyberGroups,
      gamingGroup,
      shopExtrasGroup,
      {
        label: 'Custom Request',
        options: ['Multiple Services / Custom Order'],
      },
    ];
  }, []);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const cleanName = customerName.trim();
  const cleanEmail = customerEmail.trim();
  const cleanService = selectedService.trim();
  const cleanNotes = additionalNotes.trim();

  const liveWhatsappMessage = useMemo(() => {
    const lines = [
      `Hello ${BUSINESS_CONFIG.name}! I would like to book a service:`,
      `• Name: ${cleanName}`,
      `• Email Address: ${cleanEmail}`,
      `• Service Requested: ${cleanService}`,
      `• Date of Delivery: ${formatReadableDate(deliveryDate)} (${deliveryDate})`,
    ];
    if (cleanNotes) {
      lines.push(`• Additional Notes: ${cleanNotes}`);
    }
    lines.push('Please confirm availability and next steps.');
    return lines.join('\n');
  }, [cleanName, cleanEmail, cleanService, deliveryDate, cleanNotes]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (cleanName.length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      nextErrors.customerEmail = 'Please enter a valid email address.';
    }

    if (!cleanService) {
      nextErrors.selectedService = 'Please select the service you want offered.';
    }

    if (!deliveryDate) {
      nextErrors.deliveryDate = 'Please choose your preferred date of delivery.';
    } else if (deliveryDate < todayIso) {
      nextErrors.deliveryDate = 'Please select today or a future delivery date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setSubmitted(null);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setCopied(false);

    try {
      const saved = await createBooking({
        bookingType: 'service',
        customerName: cleanName,
        contactChannel: cleanEmail,
        serviceRequested: cleanService,
        preferredDate: deliveryDate,
        notes: cleanNotes || undefined,
      });

      const msgWithRef = `${liveWhatsappMessage}\n• Desk Reference: ${saved.referenceCode}`;

      setSubmitted({
        name: cleanName,
        email: cleanEmail,
        service: cleanService,
        deliveryDate,
        notes: cleanNotes,
        whatsappMessage: msgWithRef,
        referenceCode: saved.referenceCode,
      });
    } catch {
      setSubmitted({
        name: cleanName,
        email: cleanEmail,
        service: cleanService,
        deliveryDate,
        notes: cleanNotes,
        whatsappMessage: liveWhatsappMessage,
        syncWarning:
          'Cloud backup is temporarily unavailable, but your WhatsApp booking message is ready below.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleReset = () => {
    setCustomerName('');
    setCustomerEmail('');
    setSelectedService('');
    setDeliveryDate('');
    setAdditionalNotes('');
    setErrors({});
    setSubmitted(null);
    setCopied(false);
  };

  const content = (
    <RevealBlock className="chamfer-card luxury-conic-frame">
      <SpotlightPanel className="chamfer-card glass-luxe corner-brackets p-6 sm:p-9 lg:p-11 ice-scan-line">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Intro & What Gets Confirmed */}
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-mono text-[#7DD3FC] tracking-wide">
                  Service Booking Desk · Katani, Machakos
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  Book a Service or Delivery Date
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Reserve printing, document preparation, online portal support, graphic design, or a gaming session at {BUSINESS_CONFIG.name}. Enter your details and preferred delivery date to send your booking directly to our desk.
                </p>

                <div className="rounded-xl bg-[#09090B]/85 border border-[#2A2D37] p-4 sm:p-5 space-y-3 text-xs sm:text-sm">
                  <p className="font-mono text-[#7DD3FC] text-xs">Included in Your Booking</p>
                  <ul className="space-y-2 text-[#E4E4E7]">
                    <li className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                      <span>Full customer name for collection &amp; follow-up</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                      <span>Email address for proof files or digital delivery</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                      <span>Specific cyber, creative, print, or gaming service</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                      <span>Target date of delivery or in-shop session</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Interactive Booking Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-[#09090B]/90 border border-[#2A2D37] p-5 sm:p-7 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor={`${id}-name`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <User className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Full Name</span>
                      </label>
                      <input
                        id={`${id}-name`}
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: '' }));
                          }
                        }}
                        placeholder="e.g. Faith Wanjiku"
                        aria-invalid={Boolean(errors.customerName)}
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[46px]"
                      />
                      {errors.customerName && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor={`${id}-email`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Email Address</span>
                      </label>
                      <input
                        id={`${id}-email`}
                        type="email"
                        autoComplete="email"
                        value={customerEmail}
                        onChange={(e) => {
                          setCustomerEmail(e.target.value);
                          if (errors.customerEmail) {
                            setErrors((prev) => ({ ...prev, customerEmail: '' }));
                          }
                        }}
                        placeholder="e.g. name@example.com"
                        aria-invalid={Boolean(errors.customerEmail)}
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[46px]"
                      />
                      {errors.customerEmail && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerEmail}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Requested */}
                    <div>
                      <label
                        htmlFor={`${id}-service`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Service You Want Offered</span>
                      </label>
                      <select
                        id={`${id}-service`}
                        value={selectedService}
                        onChange={(e) => {
                          setSelectedService(e.target.value);
                          if (errors.selectedService) {
                            setErrors((prev) => ({ ...prev, selectedService: '' }));
                          }
                        }}
                        aria-invalid={Boolean(errors.selectedService)}
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[46px] [color-scheme:dark]"
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {serviceGroups.map((group) => (
                          <optgroup key={group.label} label={group.label}>
                            {group.options.map((opt) => (
                              <option key={`${group.label}-${opt}`} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.selectedService && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.selectedService}</span>
                        </p>
                      )}
                    </div>

                    {/* Date of Delivery */}
                    <div>
                      <label
                        htmlFor={`${id}-date`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                        <span>Date of Delivery</span>
                      </label>
                      <input
                        id={`${id}-date`}
                        type="date"
                        min={todayIso}
                        value={deliveryDate}
                        onChange={(e) => {
                          setDeliveryDate(e.target.value);
                          if (errors.deliveryDate) {
                            setErrors((prev) => ({ ...prev, deliveryDate: '' }));
                          }
                        }}
                        aria-invalid={Boolean(errors.deliveryDate)}
                        className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[46px] [color-scheme:dark]"
                      />
                      {errors.deliveryDate && (
                        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.deliveryDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Project Notes */}
                  <div>
                    <label
                      htmlFor={`${id}-notes`}
                      className="block text-xs font-semibold text-[#E4E4E7] mb-2"
                    >
                      Project or Booking Notes (Optional)
                    </label>
                    <textarea
                      id={`${id}-notes`}
                      rows={2}
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      placeholder="e.g. Colour prints (20 pages), A4 flyer design dimensions, or preferred session time..."
                      className="w-full rounded-lg bg-[#111216] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] disabled:opacity-60 text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all active:scale-[0.98] min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? 'Saving Booking...'
                          : 'Save Booking & Prepare WhatsApp'}
                      </span>
                    </button>
                    {submitted && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-[#191B22] hover:bg-[#2A2D37] text-xs font-semibold text-[#E4E4E7] border border-[#2A2D37] transition-colors min-h-[48px]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>New Booking</span>
                      </button>
                    )}
                  </div>

                  {/* Live Submitted Booking Summary Card */}
                  {submitted && (
                    <div
                      role="status"
                      className="animate-forge-rise rounded-xl bg-[#111216] border border-[#7DD3FC]/55 p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2A2D37]">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 text-sm font-semibold text-[#7DD3FC]">
                            <CheckCircle2 className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                            <span>
                              {submitted.referenceCode
                                ? `Saved to Chapel Hill Desk · Ref ${submitted.referenceCode}`
                                : 'Booking Message Ready'}
                            </span>
                          </div>
                          {submitted.syncWarning && (
                            <p className="text-[11px] text-amber-300">
                              {submitted.syncWarning}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191B22] border border-[#2A2D37] text-xs text-[#E4E4E7] hover:text-white min-h-[38px]"
                          >
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{copied ? 'Copied' : 'Copy Details'}</span>
                          </button>
                          <a
                            href={buildWhatsAppUrl(submitted.whatsappMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-xs font-semibold text-white border border-[#7DD3FC]/45 min-h-[38px]"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#BAE6FD]" aria-hidden="true" />
                            <span>Open WhatsApp Now</span>
                          </a>
                        </div>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                        <div className="rounded-lg bg-[#09090B] border border-[#2A2D37] p-3">
                          <dt className="font-mono text-[#7DD3FC] mb-1">Name</dt>
                          <dd className="text-sm font-semibold text-white break-words">
                            {submitted.name}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#09090B] border border-[#2A2D37] p-3">
                          <dt className="font-mono text-[#7DD3FC] mb-1">Email Address</dt>
                          <dd className="text-sm font-semibold text-white break-all">
                            {submitted.email}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#09090B] border border-[#2A2D37] p-3">
                          <dt className="font-mono text-[#7DD3FC] mb-1">Service Requested</dt>
                          <dd className="text-sm font-semibold text-white break-words">
                            {submitted.service}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#09090B] border border-[#2A2D37] p-3">
                          <dt className="font-mono text-[#7DD3FC] mb-1">Date of Delivery</dt>
                          <dd className="text-sm font-mono font-semibold text-white">
                            {formatReadableDate(submitted.deliveryDate)} ({submitted.deliveryDate})
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </SpotlightPanel>
        </RevealBlock>
  );

  if (contained) {
    return <div id={id}>{content}</div>;
  }

  return (
    <section id={id} className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
};
