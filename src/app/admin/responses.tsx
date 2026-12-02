import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { subscribeToRsvps } from '../../lib/rsvp';
import { addGuestListEntry, removeGuestListEntry, subscribeToGuestList } from '../../lib/guestList';
import ResponseRow from '../../components/admin/ResponseRow';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import type { GuestListEntry, RsvpResponse } from '../../types/wedding';

function toCsv(responses: RsvpResponse[]): string {
  const header = 'First Name,Last Name,Email,Attending,Guests,Table,Message';
  const rows = responses.map((r) =>
    [r.firstName, r.lastName, r.email, r.attending ? 'Yes' : 'No', r.guestCount, r.tableNumber, r.message]
      .map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`)
      .join(','),
  );
  return [header, ...rows].join('\n');
}

export default function ResponsesScreen() {
  const theme = useTheme();
  const [responses, setResponses] = useState<RsvpResponse[]>([]);
  const [guestList, setGuestList] = useState<GuestListEntry[]>([]);
  const [search, setSearch] = useState('');
  const [guestFirst, setGuestFirst] = useState('');
  const [guestLast, setGuestLast] = useState('');

  useEffect(() => subscribeToRsvps(setResponses, () => setResponses([])), []);
  useEffect(() => subscribeToGuestList(setGuestList, () => setGuestList([])), []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return responses;
    return responses.filter((r) => `${r.firstName} ${r.lastName}`.toLowerCase().includes(term));
  }, [responses, search]);

  const attending = responses.filter((r) => r.attending).length;
  const declined = responses.filter((r) => !r.attending).length;
  const totalGuests = responses.filter((r) => r.attending).reduce((sum, r) => sum + r.guestCount, 0);

  const exportCsv = () => {
    Share.share({ message: toCsv(responses) });
  };

  const addGuest = async () => {
    if (!guestFirst.trim() || !guestLast.trim()) return;
    await addGuestListEntry(guestFirst, guestLast);
    setGuestFirst('');
    setGuestLast('');
  };

  const shareInviteLink = (entry: GuestListEntry) => {
    const link = `ourwedding://invite/${entry.code}`;
    Share.share({
      message: `You're invited to our wedding! Open this link in the app to see your personal invitation: ${link}`,
    });
  };

  const inputStyle = [
    styles.search,
    { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.back, { color: theme.colors.ink }]}>‹ Back</Text>
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.ink }]}>RSVP Responses</Text>
        <Pressable onPress={exportCsv}>
          <Text style={[styles.export, { color: theme.colors.ink }]}>Export</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.ink }]}>{attending}</Text>
            <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Attending</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.ink }]}>{declined}</Text>
            <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Declined</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Text style={[styles.statValue, { color: theme.colors.ink }]}>{totalGuests}</Text>
            <Text style={[styles.statLabel, { color: theme.colors.inkMuted }]}>Total Guests</Text>
          </View>
        </View>

        <TextInput
          style={inputStyle}
          placeholder="Search by name"
          placeholderTextColor={theme.colors.inkMuted}
          value={search}
          onChangeText={setSearch}
        />

        {filtered.map((response) => (
          <ResponseRow key={response.id} response={response} />
        ))}
        {filtered.length === 0 && <Text style={[styles.empty, { color: theme.colors.inkMuted }]}>No responses yet.</Text>}

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Guest List & Personalized Links</Text>
        <Text style={[styles.sectionHint, { color: theme.colors.inkMuted }]}>
          Add names to (optionally) require an exact match before RSVP, and to generate a personal invite
          link per guest. Opening a guest&apos;s link greets them by name and pre-fills their RSVP - note it
          only works on a phone that already has this app installed.
        </Text>
        <View style={styles.guestRow}>
          <TextInput
            style={[...inputStyle, styles.half]}
            placeholder="First name"
            placeholderTextColor={theme.colors.inkMuted}
            value={guestFirst}
            onChangeText={setGuestFirst}
          />
          <TextInput
            style={[...inputStyle, styles.half]}
            placeholder="Last name"
            placeholderTextColor={theme.colors.inkMuted}
            value={guestLast}
            onChangeText={setGuestLast}
          />
          <Pressable style={[styles.addGuestButton, { backgroundColor: theme.colors.ink }]} onPress={addGuest}>
            <Text style={[styles.addGuestButtonText, { color: theme.colors.surface }]}>Add</Text>
          </Pressable>
        </View>
        {guestList.map((entry) => (
          <View key={entry.id} style={[styles.guestListRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.guestListInfo}>
              <Text style={[styles.guestListName, { color: theme.colors.ink }]}>
                {entry.firstName} {entry.lastName}
              </Text>
              <Text style={[styles.guestListCode, { color: theme.colors.inkMuted }]}>Code: {entry.code}</Text>
            </View>
            <View style={styles.guestListActions}>
              <Pressable onPress={() => shareInviteLink(entry)} hitSlop={8}>
                <Text style={[styles.shareLink, { color: theme.colors.primary }]}>Share Link</Text>
              </Pressable>
              <Pressable onPress={() => removeGuestListEntry(entry.id)} hitSlop={8}>
                <Text style={[styles.removeGuest, { color: theme.colors.danger }]}>Remove</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
  },
  back: {
    fontSize: fontSizes.md,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
  },
  export: {
    fontSize: fontSizes.md,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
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
  search: {
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
    marginBottom: spacing.md,
  },
  empty: {
    fontSize: fontSizes.sm,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  sectionHeading: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    marginTop: spacing.xl,
    marginBottom: spacing.xs,
  },
  sectionHint: {
    fontSize: fontSizes.xs,
    marginBottom: spacing.sm,
    lineHeight: 16,
  },
  guestRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  half: {
    flex: 1,
  },
  addGuestButton: {
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  addGuestButtonText: {
    fontWeight: '600',
  },
  guestListRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
  },
  guestListInfo: {
    flex: 1,
  },
  guestListName: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  guestListCode: {
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
  guestListActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  shareLink: {
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
  removeGuest: {
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
});
