import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { useTheme } from '../context/ThemeContext';
import { radii, spacing, fontSizes } from '../theme';

export default function EntryScreen() {
  const { config } = useWeddingConfig();
  const theme = useTheme();
  const date = new Date(config.weddingDateISO);
  const formattedDate = date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const content = (
    <View style={styles.overlay}>
      <Text style={[styles.flower, { color: theme.colors.ink }]}>❀</Text>
      <Text style={[styles.names, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
        {config.coupleNames}
      </Text>
      <Text style={[styles.date, { color: theme.colors.ink }]}>{formattedDate}</Text>
      <Text style={[styles.location, { color: theme.colors.inkMuted }]}>{config.location}</Text>

      <Link href="/invitation" asChild>
        <Pressable style={[styles.button, { backgroundColor: theme.colors.ink }]}>
          <Text style={[styles.buttonText, { color: theme.colors.surface }]}>Enter Invitation</Text>
        </Pressable>
      </Link>

      <Link href="/admin/login" asChild>
        <Pressable style={styles.adminLink}>
          <Text style={[styles.adminLinkText, { color: theme.colors.inkMuted }]}>Admin</Text>
        </Pressable>
      </Link>
    </View>
  );

  if (!config.backgroundImageUrl) {
    return <View style={[styles.background, { backgroundColor: theme.colors.background }]}>{content}</View>;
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
  },
  names: {
    fontSize: fontSizes.display,
    fontWeight: '700',
    textAlign: 'center',
  },
  date: {
    fontSize: fontSizes.lg,
    marginTop: spacing.sm,
  },
  location: {
    fontSize: fontSizes.md,
    marginTop: spacing.xs,
  },
  button: {
    marginTop: spacing.xxl,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  buttonText: {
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
    textDecorationLine: 'underline',
  },
});
