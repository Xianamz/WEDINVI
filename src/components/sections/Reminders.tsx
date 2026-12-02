import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { palette, radii, spacing, fontSizes } from '../../theme';

export default function Reminders({ reminders }: { reminders: string[] }) {
  if (reminders.length === 0) return null;
  return (
    <View style={styles.container}>
      {reminders.map((reminder, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.bullet} />
          <Text style={styles.text}>{reminder}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.ink,
    marginTop: 6,
    marginRight: spacing.sm,
  },
  text: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: palette.ink,
    lineHeight: 20,
  },
});
