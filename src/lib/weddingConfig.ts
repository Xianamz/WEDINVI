import { doc, getDoc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore';
import { firestore } from './firebase';
import { DEFAULT_WEDDING_CONFIG } from '../constants/defaultConfig';
import type { WeddingConfig } from '../types/wedding';

const CONFIG_DOC = doc(firestore, 'weddingConfig', 'main');

export function subscribeToWeddingConfig(
  onChange: (config: WeddingConfig) => void,
  onError?: (error: unknown) => void,
) {
  return onSnapshot(
    CONFIG_DOC,
    (snapshot) => {
      if (snapshot.exists()) {
        onChange({ ...DEFAULT_WEDDING_CONFIG, ...(snapshot.data() as Partial<WeddingConfig>) });
      } else {
        onChange(DEFAULT_WEDDING_CONFIG);
      }
    },
    onError,
  );
}

export async function ensureWeddingConfigExists(): Promise<void> {
  const snapshot = await getDoc(CONFIG_DOC);
  if (!snapshot.exists()) {
    await setDoc(CONFIG_DOC, DEFAULT_WEDDING_CONFIG);
  }
}

export async function updateWeddingConfig(partial: Partial<WeddingConfig>): Promise<void> {
  await ensureWeddingConfigExists();
  await updateDoc(CONFIG_DOC, partial as Record<string, unknown>);
}
