import { supabase } from './supabase';
import type { RsvpResponse } from '../types/wedding';

const TABLE = 'rsvps';

export interface NewRsvpInput {
  firstName: string;
  lastName: string;
  email: string;
  attending: boolean;
  guestCount: number;
  message: string;
}

interface RsvpRow {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  attending: boolean;
  guest_count: number;
  message: string;
  table_number: string;
  submitted_at: number;
}

function mapRow(row: RsvpRow): RsvpResponse {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    attending: row.attending,
    guestCount: row.guest_count,
    message: row.message,
    tableNumber: row.table_number,
    submittedAt: row.submitted_at,
  };
}

export async function submitRsvp(input: NewRsvpInput): Promise<void> {
  const { error } = await supabase.from(TABLE).insert({
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    attending: input.attending,
    guest_count: input.guestCount,
    message: input.message,
    table_number: '',
    submitted_at: Date.now(),
  });
  if (error) throw error;
}

export function subscribeToRsvps(
  onChange: (responses: RsvpResponse[]) => void,
  onError?: (error: unknown) => void,
) {
  let cancelled = false;

  const fetchAll = async () => {
    const { data, error } = await supabase.from(TABLE).select('*').order('submitted_at', { ascending: false });
    if (error) {
      onError?.(error);
      return;
    }
    if (!cancelled) onChange((data as RsvpRow[]).map(mapRow));
  };

  fetchAll();

  const channel = supabase
    .channel('rsvps_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, fetchAll)
    .subscribe();

  return () => {
    cancelled = true;
    supabase.removeChannel(channel);
  };
}

export async function setRsvpTableNumber(rsvpId: string, tableNumber: string): Promise<void> {
  const { error } = await supabase.from(TABLE).update({ table_number: tableNumber }).eq('id', rsvpId);
  if (error) throw error;
}

// Guests look this up while signed out, so it reads from a public view exposing only the
// name + table columns (never email/message) - see supabase/schema.sql.
export async function findRsvpTableNumber(firstName: string, lastName: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('rsvp_tables')
    .select('table_number')
    .eq('first_name', firstName)
    .eq('last_name', lastName)
    .neq('table_number', '')
    .limit(1)
    .maybeSingle();
  if (error || !data) return null;
  return data.table_number as string;
}
