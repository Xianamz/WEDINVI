import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { firestore } from './firebase';
import type { RsvpResponse } from '../types/wedding';

const RSVP_COLLECTION = collection(firestore, 'rsvps');

export interface NewRsvpInput {
  firstName: string;
  lastName: string;
  email: string;
  attending: boolean;
  guestCount: number;
  message: string;
}

export async function submitRsvp(input: NewRsvpInput): Promise<void> {
  await addDoc(RSVP_COLLECTION, {
    ...input,
    tableNumber: '',
    submittedAt: Date.now(),
  });
}

export function subscribeToRsvps(
  onChange: (responses: RsvpResponse[]) => void,
  onError?: (error: unknown) => void,
) {
  const q = query(RSVP_COLLECTION, orderBy('submittedAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const responses = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<RsvpResponse, 'id'>),
      }));
      onChange(responses);
    },
    onError,
  );
}

export async function setRsvpTableNumber(rsvpId: string, tableNumber: string): Promise<void> {
  await updateDoc(doc(firestore, 'rsvps', rsvpId), { tableNumber });
}
