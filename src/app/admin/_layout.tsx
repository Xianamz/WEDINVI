import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Redirect, Stack, usePathname } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { isFirebaseConfigured } from '../../lib/firebase';
import { palette, spacing, fontSizes } from '../../theme';

function Centered({ children }: { children: React.ReactNode }) {
  return <View style={styles.centered}>{children}</View>;
}

export default function AdminLayout() {
  const { user, initializing } = useAuth();
  const pathname = usePathname();
  const isLoginRoute = pathname === '/admin/login';

  if (!isFirebaseConfigured) {
    return (
      <Centered>
        <Text style={styles.title}>Firebase not configured</Text>
        <Text style={styles.body}>
          Copy .env.example to .env, fill in your Firebase project&apos;s web config values, and restart
          the dev server to enable admin login.
        </Text>
      </Centered>
    );
  }

  if (initializing) {
    return (
      <Centered>
        <ActivityIndicator color={palette.ink} />
      </Centered>
    );
  }

  if (!user && !isLoginRoute) {
    return <Redirect href="/admin/login" />;
  }

  if (user && isLoginRoute) {
    return <Redirect href="/admin/dashboard" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    backgroundColor: palette.background,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.ink,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  body: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
