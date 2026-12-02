import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import { setRsvpTableNumber } from '../../lib/rsvp';
import type { RsvpResponse } from '../../types/wedding';

export default function ResponseRow({ response }: { response: RsvpResponse }) {
  const theme = useTheme();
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
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.name, { color: theme.colors.ink }]}>
          {response.firstName} {response.lastName}
        </Text>
        <View style={[styles.badge, response.attending ? styles.badgeYes : styles.badgeNo]}>
          <Text style={[styles.badgeText, { color: theme.colors.ink }]}>
            {response.attending ? 'Attending' : 'Declined'}
          </Text>
        </View>
      </View>
      {response.email ? <Text style={[styles.detail, { color: theme.colors.inkMuted }]}>{response.email}</Text> : null}
      {response.attending ? (
        <Text style={[styles.detail, { color: theme.colors.inkMuted }]}>Guests: {response.guestCount}</Text>
      ) : null}
      {response.message ? (
        <Text style={[styles.message, { color: theme.colors.ink }]}>&quot;{response.message}&quot;</Text>
      ) : null}

      <View style={styles.tableRow}>
        <TextInput
          style={[styles.tableInput, { borderColor: theme.colors.border, color: theme.colors.ink }]}
          placeholder="Table #"
          placeholderTextColor={theme.colors.inkMuted}
          value={table}
          onChangeText={setTable}
        />
        <Pressable style={[styles.saveButton, { backgroundColor: theme.colors.ink }]} onPress={saveTable} disabled={saving}>
          <Text style={[styles.saveButtonText, { color: theme.colors.surface }]}>{saving ? 'Saving...' : 'Save'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.md,
    borderWidth: 1,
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
  },
  detail: {
    fontSize: fontSizes.sm,
    marginTop: 2,
  },
  message: {
    fontSize: fontSizes.sm,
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
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    fontSize: fontSizes.sm,
  },
  saveButton: {
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  saveButtonText: {
    fontWeight: '600',
    fontSize: fontSizes.sm,
  },
});
