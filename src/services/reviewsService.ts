import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { TestimonialCategory, TestimonialItem } from '../config/business';

export const REVIEW_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  locationMin: 2,
  locationMax: 80,
  serviceMin: 2,
  serviceMax: 100,
  quoteMin: 10,
  quoteMax: 600,
  ratingMin: 1,
  ratingMax: 5,
} as const;

export const ALLOWED_REVIEW_CATEGORIES: readonly TestimonialCategory[] = [
  'Cyber & Print',
  'Gaming & Simulators',
  'Creative Studio',
];

export interface PublishedReview extends TestimonialItem {
  createdAtLabel?: string;
  isLive?: boolean;
}

export interface NewReviewInput {
  name: string;
  location: string;
  service: string;
  category: TestimonialCategory;
  rating: number;
  quote: string;
}

const REVIEWS_COLLECTION = 'reviews';

function generateSafeReviewId(): string {
  const randomSuffix = Math.random().toString(36).replace(/[^a-z0-9]/g, '').slice(0, 8);
  return `rev_${Date.now()}_${randomSuffix || 'guest'}`;
}

function formatReviewTimestamp(ts: unknown): string | undefined {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  return undefined;
}

export function subscribeToPublishedReviews(
  onData: (reviews: PublishedReview[]) => void,
  onFailure?: (err: Error) => void
): () => void {
  const reviewsQuery = query(
    collection(db, REVIEWS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    reviewsQuery,
    (snapshot) => {
      const items: PublishedReview[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: typeof data.name === 'string' ? data.name : 'Verified Guest',
          location:
            typeof data.location === 'string' ? data.location : 'Katani, Machakos',
          service:
            typeof data.service === 'string' ? data.service : 'Chapel Hill Service',
          category: ALLOWED_REVIEW_CATEGORIES.includes(
            data.category as TestimonialCategory
          )
            ? (data.category as TestimonialCategory)
            : 'Cyber & Print',
          rating:
            typeof data.rating === 'number' &&
            data.rating >= REVIEW_LIMITS.ratingMin &&
            data.rating <= REVIEW_LIMITS.ratingMax
              ? Math.round(data.rating)
              : 5,
          quote: typeof data.quote === 'string' ? data.quote : '',
          createdAtLabel: formatReviewTimestamp(data.createdAt),
          isLive: true,
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
      } catch (wrappedError) {
        if (onFailure && wrappedError instanceof Error) {
          onFailure(wrappedError);
        }
      }
    }
  );
}

export async function publishReview(input: NewReviewInput): Promise<string> {
  const cleanName = input.name.trim().slice(0, REVIEW_LIMITS.nameMax);
  const cleanLocation = input.location.trim().slice(0, REVIEW_LIMITS.locationMax);
  const cleanService = input.service.trim().slice(0, REVIEW_LIMITS.serviceMax);
  const cleanQuote = input.quote.trim().slice(0, REVIEW_LIMITS.quoteMax);
  const cleanRating = Math.min(
    REVIEW_LIMITS.ratingMax,
    Math.max(REVIEW_LIMITS.ratingMin, Math.round(input.rating))
  );

  if (cleanName.length < REVIEW_LIMITS.nameMin) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (cleanLocation.length < REVIEW_LIMITS.locationMin) {
    throw new Error('Please enter your location (e.g., Katani or Machakos).');
  }
  if (cleanService.length < REVIEW_LIMITS.serviceMin) {
    throw new Error('Please select or enter the service you used.');
  }
  if (!ALLOWED_REVIEW_CATEGORIES.includes(input.category)) {
    throw new Error('Please select a valid service division.');
  }
  if (cleanQuote.length < REVIEW_LIMITS.quoteMin) {
    throw new Error('Please share at least 10 characters in your review.');
  }

  const reviewId = generateSafeReviewId();
  const docPath = `${REVIEWS_COLLECTION}/${reviewId}`;

  try {
    await setDoc(doc(db, REVIEWS_COLLECTION, reviewId), {
      name: cleanName,
      location: cleanLocation,
      service: cleanService,
      category: input.category,
      rating: cleanRating,
      quote: cleanQuote,
      createdAt: serverTimestamp(),
    });
    return reviewId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}
