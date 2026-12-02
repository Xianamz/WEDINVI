import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { palette, radii, spacing, fontSizes } from '../../theme';
import { setRsvpTableNumber } from '../../lib/rsvp';
import type { RsvpResponse } from '../../types/wedding';

export default function ResponseRow({ response }: { response: RsvpResponse }) {
  const [table, setTable] = useState(response.tableNumber);
  const [saving, setSaving] = useState(false);

  const saveTable = async () => {
    setSaving(true);
    try {
      await setRsvpTableNumber(response.id, table.trim());
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>
          {response.firstName} {response.lastName}
        </Text>
        <View style={[styles.badge, response.attending ? styles.badgeYes : styles.badgeNo]}>
          <Text style={styles.badgeText}>{response.attending ? 'Attending' : 'Declined'}</Text>
        </View>
      </View>
      {response.email ? <Text style={styles.detail}>{response.email}</Text> : null}
      {response.attending ? <Text style={styles.detail}>Guests: {response.guestCount}</Text> : null}
      {response.message ? <Text style={styles.message}>&quot;{response.message}&quot;</Text> : null}

      <View style={styles.tableRow}>
        <TextInput
          style={styles.tableInput}
          placeholder="Table #"
          placeholderTextColor={palette.inkMuted}
          value={table}
          onChangeText={setTable}
        />
        <Pressable style={styles.saveButton} onPress={saveTable} disabled={saving}>
          <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.ink,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  badgeYes: {
    backgroundColor: '#E4EDE3',
  },
  badgeNo: {
    backgroundColor: '#F3E1DF',
  },
  badgeText: {
    fontSize: fontSizes.xs,
    fontWeight: '600',
    color: palette.ink,
  },
  detail: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    marginTop: 2,
  },
  message: {
    fontSize: fontSizes.sm,
    color: palette.ink,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  tableRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  tableInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    fontSize: fontSizes.sm,
    color: palette.ink,
  },
  saveButton: {
    backgroundColor: palette.ink,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  saveButtonText: {
    color: palette.surface,
    fontWeight: '600',
    fontSize: fontSizes.sm,
  },
});
