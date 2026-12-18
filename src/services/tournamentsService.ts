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

export const TOURNAMENT_REG_LIMITS = {
  playerNameMin: 2,
  playerNameMax: 60,
  gamertagMin: 2,
  gamertagMax: 40,
  areaMin: 2,
  areaMax: 60,
  tournamentIdMax: 64,
  tournamentTitleMax: 100,
} as const;

export interface TournamentRegistration {
  id: string;
  tournamentId: string;
  tournamentTitle: string;
  playerName: string;
  gamertag: string;
  area: string;
  createdAtLabel?: string;
}

export interface NewTournamentRegistrationInput {
  tournamentId: string;
  tournamentTitle: string;
  playerName: string;
  gamertag: string;
  area: string;
}

const REGISTRATIONS_COLLECTION = 'tournament_registrations';

function generateRegistrationId(): string {
  const randomSuffix = Math.random()
    .toString(36)
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 7);
  return `reg_${Date.now()}_${randomSuffix || 'player'}`;
}

function formatRegTimestamp(ts: unknown): string | undefined {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString('en-KE', {
      month: 'short',
      day: 'numeric',
    });
  }
  return undefined;
}

export function subscribeToTournamentRegistrations(
  onData: (rows: TournamentRegistration[]) => void,
  onFailure?: (err: Error) => void
): () => void {
  const q = query(
    collection(db, REGISTRATIONS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: TournamentRegistration[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          tournamentId:
            typeof data.tournamentId === 'string' ? data.tournamentId : '',
          tournamentTitle:
            typeof data.tournamentTitle === 'string'
              ? data.tournamentTitle
              : 'Chapel Hill Tournament',
          playerName:
            typeof data.playerName === 'string' ? data.playerName : 'Challenger',
          gamertag:
            typeof data.gamertag === 'string' ? data.gamertag : 'Player',
          area: typeof data.area === 'string' ? data.area : 'Katani',
          createdAtLabel: formatRegTimestamp(data.createdAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, REGISTRATIONS_COLLECTION);
      } catch (wrappedError) {
        if (onFailure && wrappedError instanceof Error) {
          onFailure(wrappedError);
        }
      }
    }
  );
}

export async function registerForTournament(
  input: NewTournamentRegistrationInput
): Promise<string> {
  const tournamentId = input.tournamentId
    .trim()
    .slice(0, TOURNAMENT_REG_LIMITS.tournamentIdMax);
  const tournamentTitle = input.tournamentTitle
    .trim()
    .slice(0, TOURNAMENT_REG_LIMITS.tournamentTitleMax);
  const playerName = input.playerName
    .trim()
    .slice(0, TOURNAMENT_REG_LIMITS.playerNameMax);
  const gamertag = input.gamertag
    .trim()
    .slice(0, TOURNAMENT_REG_LIMITS.gamertagMax);
  const area = input.area.trim().slice(0, TOURNAMENT_REG_LIMITS.areaMax);

  if (!/^[a-zA-Z0-9_-]{2,64}$/.test(tournamentId)) {
    throw new Error('Please choose a valid tournament.');
  }
  if (playerName.length < TOURNAMENT_REG_LIMITS.playerNameMin) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (gamertag.length < TOURNAMENT_REG_LIMITS.gamertagMin) {
    throw new Error('Please enter a gamertag or squad name (at least 2 characters).');
  }
  if (area.length < TOURNAMENT_REG_LIMITS.areaMin) {
    throw new Error('Please enter your area (e.g., Katani or Machakos).');
  }

  const registrationId = generateRegistrationId();
  const docPath = `${REGISTRATIONS_COLLECTION}/${registrationId}`;

  try {
    await setDoc(doc(db, REGISTRATIONS_COLLECTION, registrationId), {
      tournamentId,
      tournamentTitle,
      playerName,
      gamertag,
      area,
      createdAt: serverTimestamp(),
    });
    return registrationId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}
