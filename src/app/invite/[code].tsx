import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import { findGuestByCode } from '../../lib/guestList';
import { setPendingGuest } from '../../lib/pendingGuest';
import { spacing, fontSizes, radii } from '../../theme';
import type { GuestListEntry } from '../../types/wedding';

type LookupState = { status: 'loading' } | { status: 'found'; guest: GuestListEntry } | { status: 'not-found' };

export default function InviteByCodeScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const theme = useTheme();
  const { config } = useWeddingConfig();
  const [state, setState] = useState<LookupState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    findGuestByCode(code ?? '').then((guest) => {
      if (cancelled) return;
      setState(guest ? { status: 'found', guest } : { status: 'not-found' });
    });
    return () => {
      cancelled = true;
    };
  }, [code]);

  const continueToInvitation = () => {
    if (state.status === 'found') {
      setPendingGuest({ firstName: state.guest.firstName, lastName: state.guest.lastName });
    }
    router.replace('/invitation');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {state.status === 'loading' && <ActivityIndicator color={theme.colors.ink} />}

      {state.status === 'found' && (
        <>
          <Text style={styles.flower}>❀</Text>
          <Text style={[styles.title, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            Hi {state.guest.firstName}!
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.inkMuted }]}>
            You&apos;re on the guest list for {config.coupleNames}&apos;s wedding. 🎉
          </Text>
        </>
      )}

      {state.status === 'not-found' && (
        <>
          <Text style={[styles.title, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            Welcome!
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.inkMuted }]}>
            We couldn&apos;t recognize this invite link, but you&apos;re welcome to view the invitation and RSVP
            below.
          </Text>
        </>
      )}

      {state.status !== 'loading' && (
        <Pressable style={[styles.button, { backgroundColor: theme.colors.ink }]} onPress={continueToInvitation}>
          <Text style={[styles.buttonText, { color: theme.colors.surface }]}>View Invitation</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  flower: {
    fontSize: 32,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSizes.md,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  button: {
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  buttonText: {
    fontSize: fontSizes.md,
    fontWeight: '700',
  },
});
