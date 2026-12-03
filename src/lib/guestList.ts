import { supabase } from './supabase';
import type { GuestListEntry } from '../types/wedding';

const TABLE = 'guest_list';

interface GuestRow {
  id: string;
  first_name: string;
  last_name: string;
  code: string;
}

function mapRow(row: GuestRow): GuestListEntry {
  return { id: row.id, firstName: row.first_name, lastName: row.last_name, code: row.code };
}

function generateGuestCode(): string {
  return (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).slice(-6).toUpperCase();
}

export function subscribeToGuestList(
  onChange: (entries: GuestListEntry[]) => void,
  onError?: (error: unknown) => void,
) {
  let cancelled = false;

  const fetchAll = async () => {
    const { data, error } = await supabase.from(TABLE).select('*');
    if (error) {
      onError?.(error);
      return;
    }
    if (!cancelled) onChange((data as GuestRow[]).map(mapRow));
  };

  fetchAll();

  const channel = supabase
    .channel('guest_list_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, fetchAll)
    .subscribe();

  return () => {
    cancelled = true;
    supabase.removeChannel(channel);
  };
}

export async function addGuestListEntry(firstName: string, lastName: string): Promise<void> {
  const { error } = await supabase.from(TABLE).insert({
    first_name: firstName.trim(),
    last_name: lastName.trim(),
    code: generateGuestCode(),
  });
  if (error) throw error;
}

export async function removeGuestListEntry(id: string): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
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
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('code', code.trim().toUpperCase())
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data as GuestRow);
}
