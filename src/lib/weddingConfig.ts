import { supabase } from './supabase';
import { DEFAULT_WEDDING_CONFIG } from '../constants/defaultConfig';
import type { WeddingConfig } from '../types/wedding';

const TABLE = 'wedding_config';
const ROW_ID = 1;

async function fetchWeddingConfig(): Promise<WeddingConfig> {
  const { data, error } = await supabase.from(TABLE).select('data').eq('id', ROW_ID).maybeSingle();
  if (error || !data) return DEFAULT_WEDDING_CONFIG;
  return { ...DEFAULT_WEDDING_CONFIG, ...(data.data as Partial<WeddingConfig>) };
}

export function subscribeToWeddingConfig(
  onChange: (config: WeddingConfig) => void,
  onError?: (error: unknown) => void,
) {
  let cancelled = false;

  fetchWeddingConfig()
    .then((config) => !cancelled && onChange(config))
    .catch((error) => onError?.(error));

  const channel = supabase
    .channel('wedding_config_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, () => {
      fetchWeddingConfig()
        .then((config) => !cancelled && onChange(config))
        .catch((error) => onError?.(error));
    })
    .subscribe();

  return () => {
    cancelled = true;
    supabase.removeChannel(channel);
  };
}

export async function updateWeddingConfig(partial: Partial<WeddingConfig>): Promise<void> {
  const current = await fetchWeddingConfig();
  const next = { ...current, ...partial };
  const { error } = await supabase.from(TABLE).upsert({ id: ROW_ID, data: next }, { onConflict: 'id' });
  if (error) throw error;
}
