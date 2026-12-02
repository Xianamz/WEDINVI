import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';

export default function Reminders({ reminders }: { reminders: string[] }) {
  const theme = useTheme();
  if (reminders.length === 0) return null;
  return (
    <View style={styles.container}>
      {reminders.map((reminder, index) => (
        <View
          key={index}
          style={[styles.row, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        >
          <View style={[styles.bullet, { backgroundColor: theme.colors.ink }]} />
          <Text style={[styles.text, { color: theme.colors.ink }]}>{reminder}</Text>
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
    borderRadius: radii.md,
    borderWidth: 1,
    padding: spacing.md,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: spacing.sm,
  },
  text: {
    flex: 1,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
});
