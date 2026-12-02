import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { palette, radii, spacing, fontSizes } from '../../theme';
import type { VenueInfo } from '../../types/wedding';

interface VenueCardProps {
  label: string;
  venue: VenueInfo;
}

export default function VenueCard({ label, venue }: VenueCardProps) {
  return (
    <View style={styles.card}>
      {venue.photoUrl ? (
        <Image source={{ uri: venue.photoUrl }} style={styles.photo} contentFit="cover" />
      ) : null}
      <View style={styles.body}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.name}>{venue.name}</Text>
        <Text style={styles.detail}>{venue.address}</Text>
        <Text style={styles.detail}>{venue.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.border,
  },
  photo: {
    width: '100%',
    height: 160,
  },
  body: {
    padding: spacing.md,
  },
  label: {
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.ink,
    marginBottom: 4,
  },
  detail: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
  },
});
