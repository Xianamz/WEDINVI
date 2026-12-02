import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing } from '../../theme';

interface CountdownTimerProps {
  targetDateISO: string;
}

function getTimeParts(targetDateISO: string) {
  const diffMs = Math.max(0, new Date(targetDateISO).getTime() - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function CountdownTimer({ targetDateISO }: CountdownTimerProps) {
  const theme = useTheme();
  const [parts, setParts] = useState(() => getTimeParts(targetDateISO));

  useEffect(() => {
    const interval = setInterval(() => setParts(getTimeParts(targetDateISO)), 1000);
    return () => clearInterval(interval);
  }, [targetDateISO]);

  const units: [string, number][] = [
    ['Days', parts.days],
    ['Hours', parts.hours],
    ['Mins', parts.minutes],
    ['Secs', parts.seconds],
  ];

  return (
    <View style={styles.row}>
      {units.map(([label, value]) => (
        <View
          key={label}
          style={[styles.box, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        >
          <Text style={[styles.value, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            {String(value).padStart(2, '0')}
          </Text>
          <Text style={[styles.label, { color: theme.colors.inkMuted }]}>{label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  box: {
    borderRadius: radii.md,
    borderWidth: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    minWidth: 64,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
