import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { spacing } from '../../theme';

export default function SectionDivider() {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
      <Text style={[styles.flower, { color: theme.colors.inkMuted }]}>❀</Text>
      <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  line: {
    flex: 1,
    height: 1,
  },
  flower: {
    marginHorizontal: spacing.sm,
    fontSize: 16,
  },
});
