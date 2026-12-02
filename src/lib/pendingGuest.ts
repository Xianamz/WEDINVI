// Holds the guest identified by a personalized invite link (src/app/invite/[code].tsx) for the
// current app session, so the RSVP form can pre-fill their name and skip the guest-list check.
// Intentionally a plain in-memory module value (not persisted) - it only needs to survive the
// single navigation from the invite link into the RSVP form.
export interface PendingGuest {
  firstName: string;
  lastName: string;
}

let pendingGuest: PendingGuest | null = null;

export function setPendingGuest(guest: PendingGuest): void {
  pendingGuest = guest;
}

export function consumePendingGuest(): PendingGuest | null {
  const guest = pendingGuest;
  pendingGuest = null;
  return guest;
}
