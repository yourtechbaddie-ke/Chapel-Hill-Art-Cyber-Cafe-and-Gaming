import { BUSINESS_CONFIG, OperatingHourEntry } from '../config/business';

export interface NairobiStatus {
  isOpen: boolean;
  currentTimeFormatted: string;
  currentDayName: string;
  todayEntry: OperatingHourEntry;
  statusText: string;
  subText: string;
}

export function getNairobiOperatingStatus(now: Date = new Date()): NairobiStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: BUSINESS_CONFIG.timezone,
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
  const hour24Formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: BUSINESS_CONFIG.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const [hourStr, minuteStr] = hour24Formatter.format(now).split(':');
  const hour24 = Number(hourStr);
  const minute = Number(minuteStr);
  const currentMinutes = hour24 * 60 + minute;

  const todayEntry =
    BUSINESS_CONFIG.operatingHours.find((h) => h.day === weekdayPart) ??
    BUSINESS_CONFIG.operatingHours[0];

  const openMinutes = todayEntry.open24 * 60;
  const closeMinutes = todayEntry.close24 * 60;
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const timeOnlyFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: BUSINESS_CONFIG.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const currentTimeFormatted = timeOnlyFormatter.format(now);

  let subText = '';
  if (isOpen) {
    subText = `Closes today at 8:00 PM EAT`;
  } else if (currentMinutes < openMinutes) {
    const opensAt = todayEntry.day === 'Sunday' ? '2:00 PM' : '9:00 AM';
    subText = `Opens today at ${opensAt} EAT`;
  } else {
    // After 8 PM: find tomorrow's opening time
    const tomorrowIndex = (todayEntry.dayIndex + 1) % 7;
    const tomorrow =
      BUSINESS_CONFIG.operatingHours.find((h) => h.dayIndex === tomorrowIndex) ??
      BUSINESS_CONFIG.operatingHours[0];
    const tomorrowOpen = tomorrow.day === 'Sunday' ? '2:00 PM' : '9:00 AM';
    subText = `Opens ${tomorrow.day} at ${tomorrowOpen} EAT`;
  }

  return {
    isOpen,
    currentTimeFormatted,
    currentDayName: todayEntry.day,
    todayEntry,
    statusText: isOpen ? 'Open Now' : 'Currently Closed',
    subText,
  };
}
