import { useFonts } from 'expo-font';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { CormorantGaramond_600SemiBold } from '@expo-google-fonts/cormorant-garamond';
import { Cinzel_600SemiBold } from '@expo-google-fonts/cinzel';
import { EBGaramond_500Medium } from '@expo-google-fonts/eb-garamond';
import { Lora_600SemiBold } from '@expo-google-fonts/lora';
import { DancingScript_700Bold } from '@expo-google-fonts/dancing-script';
import { GreatVibes_400Regular } from '@expo-google-fonts/great-vibes';
import { AlexBrush_400Regular } from '@expo-google-fonts/alex-brush';
import { Parisienne_400Regular } from '@expo-google-fonts/parisienne';
import { Sacramento_400Regular } from '@expo-google-fonts/sacramento';
import { Montserrat_600SemiBold } from '@expo-google-fonts/montserrat';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import { Raleway_600SemiBold } from '@expo-google-fonts/raleway';
import { JosefinSans_600SemiBold } from '@expo-google-fonts/josefin-sans';
import { Quicksand_600SemiBold } from '@expo-google-fonts/quicksand';
import type { FontKey } from '../types/wedding';

export interface FontOption {
  key: FontKey;
  label: string;
  family: string | undefined;
  category: 'system' | 'serif' | 'script' | 'sans';
}

export const FONT_OPTIONS: FontOption[] = [
  { key: 'system', label: 'System Default', family: undefined, category: 'system' },
  { key: 'playfairDisplay', label: 'Playfair Display', family: 'PlayfairDisplay_700Bold', category: 'serif' },
  { key: 'cormorantGaramond', label: 'Cormorant Garamond', family: 'CormorantGaramond_600SemiBold', category: 'serif' },
  { key: 'cinzel', label: 'Cinzel', family: 'Cinzel_600SemiBold', category: 'serif' },
  { key: 'ebGaramond', label: 'EB Garamond', family: 'EBGaramond_500Medium', category: 'serif' },
  { key: 'lora', label: 'Lora', family: 'Lora_600SemiBold', category: 'serif' },
  { key: 'dancingScript', label: 'Dancing Script', family: 'DancingScript_700Bold', category: 'script' },
  { key: 'greatVibes', label: 'Great Vibes', family: 'GreatVibes_400Regular', category: 'script' },
  { key: 'alexBrush', label: 'Alex Brush', family: 'AlexBrush_400Regular', category: 'script' },
  { key: 'parisienne', label: 'Parisienne', family: 'Parisienne_400Regular', category: 'script' },
  { key: 'sacramento', label: 'Sacramento', family: 'Sacramento_400Regular', category: 'script' },
  { key: 'montserrat', label: 'Montserrat', family: 'Montserrat_600SemiBold', category: 'sans' },
  { key: 'poppins', label: 'Poppins', family: 'Poppins_600SemiBold', category: 'sans' },
  { key: 'raleway', label: 'Raleway', family: 'Raleway_600SemiBold', category: 'sans' },
  { key: 'josefinSans', label: 'Josefin Sans', family: 'JosefinSans_600SemiBold', category: 'sans' },
  { key: 'quicksand', label: 'Quicksand', family: 'Quicksand_600SemiBold', category: 'sans' },
];

export function getFontFamily(key: FontKey): string | undefined {
  return FONT_OPTIONS.find((option) => option.key === key)?.family;
}

export function useThemeFonts() {
  return useFonts({
    PlayfairDisplay_700Bold,
    CormorantGaramond_600SemiBold,
    Cinzel_600SemiBold,
    EBGaramond_500Medium,
    Lora_600SemiBold,
    DancingScript_700Bold,
    GreatVibes_400Regular,
    AlexBrush_400Regular,
    Parisienne_400Regular,
    Sacramento_400Regular,
    Montserrat_600SemiBold,
    Poppins_600SemiBold,
    Raleway_600SemiBold,
    JosefinSans_600SemiBold,
    Quicksand_600SemiBold,
  });
}
