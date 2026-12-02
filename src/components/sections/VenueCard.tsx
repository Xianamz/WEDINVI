import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import type { VenueInfo } from '../../types/wedding';

interface VenueCardProps {
  label: string;
  venue: VenueInfo;
}

export default function VenueCard({ label, venue }: VenueCardProps) {
  const theme = useTheme();

  const openDirections = () => {
    if (!venue.address.trim()) return;
    const query = encodeURIComponent(venue.address);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      {venue.photoUrl ? (
        <Image source={{ uri: venue.photoUrl }} style={styles.photo} contentFit="cover" />
      ) : null}
      <View style={styles.body}>
        <Text style={[styles.label, { color: theme.colors.inkMuted }]}>{label}</Text>
        <Text style={[styles.name, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>{venue.name}</Text>
        <Text style={[styles.detail, { color: theme.colors.inkMuted }]}>{venue.address}</Text>
        <Text style={[styles.detail, { color: theme.colors.inkMuted }]}>{venue.time}</Text>

        <Pressable
          style={[styles.directionsButton, { borderColor: theme.colors.primary }]}
          onPress={openDirections}
        >
          <Text style={[styles.directionsText, { color: theme.colors.primary }]}>Get Directions</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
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
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    marginBottom: 4,
  },
  detail: {
    fontSize: fontSizes.sm,
  },
  directionsButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  directionsText: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
  },
});
