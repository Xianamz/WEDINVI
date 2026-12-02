import React, { createContext, useContext, useMemo } from 'react';
import { getFontFamily } from '../constants/fonts';
import { hexToRgba, mixHex } from '../lib/color';
import { useWeddingConfig } from './WeddingConfigContext';
import type { ThemeConfig } from '../types/wedding';

export interface ThemeColors {
  primary: string;
  background: string;
  surface: string;
  ink: string;
  inkMuted: string;
  border: string;
  overlay: string;
  success: string;
  danger: string;
}

export interface Theme {
  colors: ThemeColors;
  fontFamily: string | undefined;
}

function buildTheme(themeConfig: ThemeConfig): Theme {
  const { primaryColor, backgroundColor, textColor, fontFamily } = themeConfig;
  return {
    colors: {
      primary: primaryColor,
      background: backgroundColor,
      surface: mixHex(backgroundColor, '#FFFFFF', 0.7),
      ink: textColor,
      inkMuted: mixHex(textColor, backgroundColor, 0.45),
      border: mixHex(primaryColor, '#FFFFFF', 0.75),
      overlay: hexToRgba(textColor, 0.55),
      success: '#5C7A5A',
      danger: '#B4453E',
    },
    fontFamily: getFontFamily(fontFamily),
  };
}

const ThemeContext = createContext<Theme>(
  buildTheme({
    primaryColor: '#B5654A',
    backgroundColor: '#FFFBF6',
    textColor: '#3A2E28',
    fontFamily: 'system',
  }),
);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { config } = useWeddingConfig();
  const theme = useMemo(() => buildTheme(config.theme), [config.theme]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
