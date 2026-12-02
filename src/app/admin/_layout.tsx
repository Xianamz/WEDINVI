import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Redirect, Stack, usePathname } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { isFirebaseConfigured } from '../../lib/firebase';
import { spacing, fontSizes } from '../../theme';

function Centered({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  return <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>{children}</View>;
}

export default function AdminLayout() {
  const { user, initializing } = useAuth();
  const theme = useTheme();
  const pathname = usePathname();
  const isLoginRoute = pathname === '/admin/login';

  if (!isFirebaseConfigured) {
    return (
      <Centered>
        <Text style={[styles.title, { color: theme.colors.ink }]}>Firebase not configured</Text>
        <Text style={[styles.body, { color: theme.colors.inkMuted }]}>
          Copy .env.example to .env, fill in your Firebase project&apos;s web config values, and restart
          the dev server to enable admin login.
        </Text>
      </Centered>
    );
  }

  if (initializing) {
    return (
      <Centered>
        <ActivityIndicator color={theme.colors.ink} />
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
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  body: {
    fontSize: fontSizes.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
});
