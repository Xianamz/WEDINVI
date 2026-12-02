import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { signOutAdmin } from '../../lib/auth';
import { subscribeToRsvps } from '../../lib/rsvp';
import { palette, radii, spacing, fontSizes } from '../../theme';
import type { RsvpResponse } from '../../types/wedding';

const LINKS: { href: '/admin/edit-details' | '/admin/edit-media' | '/admin/responses'; title: string; description: string }[] = [
  {
    href: '/admin/edit-details',
    title: 'Edit Details',
    description: 'Names, date, venues, dress code, entourage, gift note, reminders, FAQs',
  },
  {
    href: '/admin/edit-media',
    title: 'Edit Media',
    description: 'Background, photos, video, music, and section transitions',
  },
  {
    href: '/admin/responses',
    title: 'RSVP Responses',
    description: 'View attendance, messages, and assign tables',
  },
];

export default function AdminDashboard() {
  const [responses, setResponses] = useState<RsvpResponse[]>([]);

  useEffect(() => subscribeToRsvps(setResponses, () => setResponses([])), []);

  const attending = responses.filter((r) => r.attending).length;
  const declined = responses.filter((r) => !r.attending).length;

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Pressable onPress={signOutAdmin}>
          <Text style={styles.signOut}>Sign Out</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{responses.length}</Text>
          <Text style={styles.statLabel}>Responses</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{attending}</Text>
          <Text style={styles.statLabel}>Attending</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{declined}</Text>
          <Text style={styles.statLabel}>Declined</Text>
        </View>
      </View>

      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>{link.title}</Text>
            <Text style={styles.cardDescription}>{link.description}</Text>
          </Pressable>
        </Link>
      ))}

      <Link href="/invitation" asChild>
        <Pressable style={styles.previewLink}>
          <Text style={styles.previewLinkText}>Preview Invitation →</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.ink,
  },
  signOut: {
    fontSize: fontSizes.sm,
    color: palette.danger,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  statValue: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.ink,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
    marginTop: 2,
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  cardTitle: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.ink,
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
  },
  previewLink: {
    marginTop: spacing.md,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  previewLinkText: {
    fontSize: fontSizes.sm,
    color: palette.ink,
    fontWeight: '600',
  },
});
