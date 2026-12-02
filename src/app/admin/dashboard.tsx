import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { signOutAdmin } from '../../lib/auth';
import { subscribeToRsvps } from '../../lib/rsvp';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import type { RsvpResponse } from '../../types/wedding';

const LINKS: { href: '/admin/edit-details' | '/admin/edit-media' | '/admin/responses'; title: string; description: string }[] = [
  {
    href: '/admin/edit-details',
    title: 'Edit Details',
    description: 'Names, date, venues, dress code, entourage, gift note, reminders, FAQs',
  },
  {
    href: '/admin/edit-media',
    title: 'Edit Media & Theme',
    description: 'Background, photos, video, music, colors, fonts, and section transitions',
  },
  {
    href: '/admin/responses',
    title: 'RSVP Responses',
    description: 'View attendance, messages, guest list links, and assign tables',
  },
];

export default function AdminDashboard() {
  const theme = useTheme();
  const [responses, setResponses] = useState<RsvpResponse[]>([]);

  useEffect(() => subscribeToRsvps(setResponses, () => setResponses([])), []);

  const attending = responses.filter((r) => r.attending).length;
  const declined = responses.filter((r) => !r.attending).length;

  return (
    <ScrollView style={[styles.flex, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: theme.colors.ink }]}>Admin Dashboard</Text>
        <Pressable onPress={signOutAdmin}>
          <Text style={[styles.signOut, { color: theme.colors.danger }]}>Sign Out</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.ink }]}>{responses.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Responses</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.ink }]}>{attending}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Attending</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.ink }]}>{declined}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Declined</Text>
        </View>
      </View>

      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} asChild>
          <Pressable style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Text style={[styles.cardTitle, { color: theme.colors.ink }]}>{link.title}</Text>
            <Text style={[styles.cardDescription, { color: theme.colors.inkMuted }]}>{link.description}</Text>
          </Pressable>
        </Link>
      ))}

      <Link href="/invitation" asChild>
        <Pressable style={styles.previewLink}>
          <Text style={[styles.previewLinkText, { color: theme.colors.ink }]}>Preview Invitation →</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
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
  },
  signOut: {
    fontSize: fontSizes.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statBox: {
    flex: 1,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  statValue: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  cardTitle: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: fontSizes.sm,
  },
  previewLink: {
    marginTop: spacing.md,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  previewLinkText: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
});
