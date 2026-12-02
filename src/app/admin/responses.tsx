import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { subscribeToRsvps } from '../../lib/rsvp';
import { addGuestListEntry, removeGuestListEntry, subscribeToGuestList } from '../../lib/guestList';
import ResponseRow from '../../components/admin/ResponseRow';
import { palette, radii, spacing, fontSizes } from '../../theme';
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

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>RSVP Responses</Text>
        <Pressable onPress={exportCsv}>
          <Text style={styles.export}>Export</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{attending}</Text>
            <Text style={styles.statLabel}>Attending</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{declined}</Text>
            <Text style={styles.statLabel}>Declined</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{totalGuests}</Text>
            <Text style={styles.statLabel}>Total Guests</Text>
          </View>
        </View>

        <TextInput
          style={styles.search}
          placeholder="Search by name"
          placeholderTextColor={palette.inkMuted}
          value={search}
          onChangeText={setSearch}
        />

        {filtered.map((response) => (
          <ResponseRow key={response.id} response={response} />
        ))}
        {filtered.length === 0 && <Text style={styles.empty}>No responses yet.</Text>}

        <Text style={styles.sectionHeading}>Guest List (optional RSVP validation)</Text>
        <Text style={styles.sectionHint}>
          If you add names here, guests must match one exactly to submit an RSVP. Leave empty to allow anyone.
        </Text>
        <View style={styles.guestRow}>
          <TextInput
            style={[styles.guestInput, styles.half]}
            placeholder="First name"
            placeholderTextColor={palette.inkMuted}
            value={guestFirst}
            onChangeText={setGuestFirst}
          />
          <TextInput
            style={[styles.guestInput, styles.half]}
            placeholder="Last name"
            placeholderTextColor={palette.inkMuted}
            value={guestLast}
            onChangeText={setGuestLast}
          />
          <Pressable style={styles.addGuestButton} onPress={addGuest}>
            <Text style={styles.addGuestButtonText}>Add</Text>
          </Pressable>
        </View>
        {guestList.map((entry) => (
          <View key={entry.id} style={styles.guestListRow}>
            <Text style={styles.guestListName}>
              {entry.firstName} {entry.lastName}
            </Text>
            <Pressable onPress={() => removeGuestListEntry(entry.id)}>
              <Text style={styles.removeGuest}>Remove</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: palette.background,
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
    color: palette.ink,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.ink,
  },
  export: {
    fontSize: fontSizes.md,
    color: palette.ink,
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
  search: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
    color: palette.ink,
    backgroundColor: palette.surface,
    marginBottom: spacing.md,
  },
  empty: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  sectionHeading: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.ink,
    marginTop: spacing.xl,
    marginBottom: spacing.xs,
  },
  sectionHint: {
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
    marginBottom: spacing.sm,
  },
  guestRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  half: {
    flex: 1,
  },
  guestInput: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.sm,
    color: palette.ink,
    backgroundColor: palette.surface,
  },
  addGuestButton: {
    backgroundColor: palette.ink,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  addGuestButtonText: {
    color: palette.surface,
    fontWeight: '600',
  },
  guestListRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  guestListName: {
    fontSize: fontSizes.sm,
    color: palette.ink,
  },
  removeGuest: {
    fontSize: fontSizes.xs,
    color: palette.danger,
    fontWeight: '600',
  },
});
