import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export const BOOKING_LIMITS = {
  customerNameMin: 2,
  customerNameMax: 80,
  contactChannelMin: 5,
  contactChannelMax: 120,
  serviceRequestedMin: 2,
  serviceRequestedMax: 140,
  sessionDetailsMax: 140,
  notesMax: 500,
} as const;

export type BookingType = 'service' | 'gaming';

export interface CreateBookingInput {
  bookingType: BookingType;
  customerName: string;
  contactChannel: string;
  serviceRequested: string;
  preferredDate: string;
  sessionDetails?: string;
  notes?: string;
}

export interface SavedBookingResult {
  bookingId: string;
  referenceCode: string;
}

const BOOKINGS_COLLECTION = 'bookings';

function generateBookingId(): string {
  const randomPart = Math.random()
    .toString(36)
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 6)
    .toUpperCase();
  return `bk_${Date.now()}_${randomPart || 'CH01'}`;
}

export function formatBookingRef(bookingId: string): string {
  const tail = bookingId.split('_').pop() || bookingId.slice(-6);
  return `CH-${tail.toUpperCase()}`;
}

export async function createBooking(
  input: CreateBookingInput
): Promise<SavedBookingResult> {
  const customerName = input.customerName
    .trim()
    .slice(0, BOOKING_LIMITS.customerNameMax);
  const contactChannel = input.contactChannel
    .trim()
    .slice(0, BOOKING_LIMITS.contactChannelMax);
  const serviceRequested = input.serviceRequested
    .trim()
    .slice(0, BOOKING_LIMITS.serviceRequestedMax);
  const preferredDate = input.preferredDate.trim();
  const sessionDetails = input.sessionDetails
    ? input.sessionDetails.trim().slice(0, BOOKING_LIMITS.sessionDetailsMax)
    : '';
  const notes = input.notes
    ? input.notes.trim().slice(0, BOOKING_LIMITS.notesMax)
    : '';

  if (customerName.length < BOOKING_LIMITS.customerNameMin) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (contactChannel.length < BOOKING_LIMITS.contactChannelMin) {
    throw new Error('Please enter a valid email or WhatsApp phone number.');
  }
  if (serviceRequested.length < BOOKING_LIMITS.serviceRequestedMin) {
    throw new Error('Please select the service or gaming session.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    throw new Error('Please select a valid date (YYYY-MM-DD).');
  }

  const bookingId = generateBookingId();
  const docPath = `${BOOKINGS_COLLECTION}/${bookingId}`;

  const payload: Record<string, unknown> = {
    bookingType: input.bookingType,
    customerName,
    contactChannel,
    serviceRequested,
    preferredDate,
    status: 'pending',
    createdAt: serverTimestamp(),
  };

  if (sessionDetails) {
    payload.sessionDetails = sessionDetails;
  }
  if (notes) {
    payload.notes = notes;
  }

  try {
    await setDoc(doc(db, BOOKINGS_COLLECTION, bookingId), payload);
    return {
      bookingId,
      referenceCode: formatBookingRef(bookingId),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}
