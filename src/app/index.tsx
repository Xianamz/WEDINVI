import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { palette, radii, spacing, fontSizes } from '../theme';

export default function EntryScreen() {
  const { config } = useWeddingConfig();
  const date = new Date(config.weddingDateISO);
  const formattedDate = date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const content = (
    <View style={styles.overlay}>
      <Text style={styles.flower}>❀</Text>
      <Text style={styles.names}>{config.coupleNames}</Text>
      <Text style={styles.date}>{formattedDate}</Text>
      <Text style={styles.location}>{config.location}</Text>

      <Link href="/invitation" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Enter Invitation</Text>
        </Pressable>
      </Link>

      <Link href="/admin/login" asChild>
        <Pressable style={styles.adminLink}>
          <Text style={styles.adminLinkText}>Admin</Text>
        </Pressable>
      </Link>
    </View>
  );

  if (!config.backgroundImageUrl) {
    return <View style={styles.background}>{content}</View>;
  }

  return (
    <ImageBackground source={{ uri: config.backgroundImageUrl }} style={styles.background}>
      {content}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: palette.background,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  flower: {
    fontSize: 32,
    marginBottom: spacing.md,
    color: palette.ink,
  },
  names: {
    fontSize: fontSizes.display,
    fontWeight: '700',
    color: palette.ink,
    textAlign: 'center',
  },
  date: {
    fontSize: fontSizes.lg,
    color: palette.ink,
    marginTop: spacing.sm,
  },
  location: {
    fontSize: fontSizes.md,
    color: palette.inkMuted,
    marginTop: spacing.xs,
  },
  button: {
    marginTop: spacing.xxl,
    backgroundColor: palette.ink,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  buttonText: {
    color: palette.surface,
    fontSize: fontSizes.md,
    fontWeight: '700',
    letterSpacing: 1,
  },
  adminLink: {
    marginTop: spacing.xl,
    padding: spacing.sm,
  },
  adminLinkText: {
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
    textDecorationLine: 'underline',
  },
});
