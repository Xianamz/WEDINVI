import { addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, query, where } from 'firebase/firestore';
import { firestore } from './firebase';
import type { GuestListEntry } from '../types/wedding';

const GUEST_LIST_COLLECTION = collection(firestore, 'guestList');

function generateGuestCode(): string {
  return (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).slice(-6).toUpperCase();
}

export function subscribeToGuestList(
  onChange: (entries: GuestListEntry[]) => void,
  onError?: (error: unknown) => void,
) {
  return onSnapshot(
    GUEST_LIST_COLLECTION,
    (snapshot) => {
      onChange(
        snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...(docSnap.data() as Omit<GuestListEntry, 'id'>) })),
      );
    },
    onError,
  );
}

export async function addGuestListEntry(firstName: string, lastName: string): Promise<void> {
  await addDoc(GUEST_LIST_COLLECTION, {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    code: generateGuestCode(),
  });
}

export async function removeGuestListEntry(id: string): Promise<void> {
  await deleteDoc(doc(firestore, 'guestList', id));
}

export function isNameOnGuestList(
  entries: GuestListEntry[],
  firstName: string,
  lastName: string,
): boolean {
  const normalize = (value: string) => value.trim().toLowerCase();
  return entries.some(
    (entry) => normalize(entry.firstName) === normalize(firstName) && normalize(entry.lastName) === normalize(lastName),
  );
}

export async function findGuestByCode(code: string): Promise<GuestListEntry | null> {
  const q = query(GUEST_LIST_COLLECTION, where('code', '==', code.trim().toUpperCase()));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  const docSnap = snapshot.docs[0];
  return { id: docSnap.id, ...(docSnap.data() as Omit<GuestListEntry, 'id'>) };
}
