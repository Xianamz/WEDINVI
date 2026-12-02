import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, spacing } from '../../theme';

export default function SectionDivider() {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text style={styles.flower}>❀</Text>
      <View style={styles.line} />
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
    backgroundColor: palette.border,
  },
  flower: {
    marginHorizontal: spacing.sm,
    color: palette.inkMuted,
    fontSize: 16,
  },
});
