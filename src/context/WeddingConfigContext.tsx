import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_WEDDING_CONFIG } from '../constants/defaultConfig';
import { subscribeToWeddingConfig } from '../lib/weddingConfig';
import { isSupabaseConfigured } from '../lib/supabase';
import type { WeddingConfig } from '../types/wedding';

interface WeddingConfigContextValue {
  config: WeddingConfig;
  loading: boolean;
}

const WeddingConfigContext = createContext<WeddingConfigContextValue>({
  config: DEFAULT_WEDDING_CONFIG,
  loading: true,
});

export function WeddingConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<WeddingConfig>(DEFAULT_WEDDING_CONFIG);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const unsubscribe = subscribeToWeddingConfig(
      (nextConfig) => {
        setConfig(nextConfig);
        setLoading(false);
      },
      () => setLoading(false),
    );
    return unsubscribe;
  }, []);

  return (
    <WeddingConfigContext.Provider value={{ config, loading }}>
      {children}
    </WeddingConfigContext.Provider>
  );
}

export function useWeddingConfig(): WeddingConfigContextValue {
  return useContext(WeddingConfigContext);
}
