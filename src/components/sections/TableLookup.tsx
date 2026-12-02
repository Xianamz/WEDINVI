import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { firestore } from '../../lib/firebase';
import { palette, radii, spacing, fontSizes } from '../../theme';

type LookupState = { status: 'idle' } | { status: 'loading' } | { status: 'found'; table: string } | { status: 'not-found' };

export default function TableLookup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [state, setState] = useState<LookupState>({ status: 'idle' });

  const handleSearch = async () => {
    if (!firstName.trim() || !lastName.trim()) return;
    setState({ status: 'loading' });
    try {
      const q = query(
        collection(firestore, 'rsvps'),
        where('firstName', '==', firstName.trim()),
        where('lastName', '==', lastName.trim()),
      );
      const snapshot = await getDocs(q);
      const match = snapshot.docs.find((docSnap) => (docSnap.data().tableNumber ?? '').length > 0);
      if (match) {
        setState({ status: 'found', table: match.data().tableNumber as string });
      } else {
        setState({ status: 'not-found' });
      }
    } catch {
      setState({ status: 'not-found' });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.half]}
          placeholder="First name"
          placeholderTextColor={palette.inkMuted}
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          style={[styles.input, styles.half]}
          placeholder="Last name"
          placeholderTextColor={palette.inkMuted}
          value={lastName}
          onChangeText={setLastName}
        />
      </View>
      <Pressable style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Find My Table</Text>
      </Pressable>

      {state.status === 'loading' && <ActivityIndicator style={styles.result} color={palette.ink} />}
      {state.status === 'found' && (
        <Text style={styles.resultFound}>You&apos;re seated at Table {state.table}</Text>
      )}
      {state.status === 'not-found' && (
        <Text style={styles.resultNotFound}>
          We couldn&apos;t find a table assignment for that name yet. Please check with the couple.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  half: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
    color: palette.ink,
    backgroundColor: palette.surface,
  },
  button: {
    backgroundColor: palette.ink,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    color: palette.surface,
    fontSize: fontSizes.md,
    fontWeight: '700',
  },
  result: {
    marginTop: spacing.md,
  },
  resultFound: {
    marginTop: spacing.md,
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.success,
    textAlign: 'center',
  },
  resultNotFound: {
    marginTop: spacing.md,
    fontSize: fontSizes.sm,
    color: palette.danger,
    textAlign: 'center',
  },
});
