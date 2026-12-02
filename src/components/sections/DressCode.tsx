import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import type { DressCodeInfo } from '../../types/wedding';

interface DressCodeProps {
  dressCode: DressCodeInfo;
}

export default function DressCode({ dressCode }: DressCodeProps) {
  const theme = useTheme();
  return (
    <View style={styles.container}>
      <Text style={[styles.description, { color: theme.colors.ink }]}>{dressCode.description}</Text>
      {dressCode.swatches.length > 0 && (
        <View style={styles.swatchRow}>
          {dressCode.swatches.map((color) => (
            <View key={color} style={[styles.swatch, { backgroundColor: color, borderColor: theme.colors.border }]} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  description: {
    fontSize: fontSizes.md,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  swatchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
});
