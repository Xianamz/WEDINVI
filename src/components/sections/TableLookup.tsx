import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { firestore } from '../../lib/firebase';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';

type LookupState = { status: 'idle' } | { status: 'loading' } | { status: 'found'; table: string } | { status: 'not-found' };

export default function TableLookup() {
  const theme = useTheme();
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

  const inputStyle = [
    styles.input,
    { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          style={[...inputStyle, styles.half]}
          placeholder="First name"
          placeholderTextColor={theme.colors.inkMuted}
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          style={[...inputStyle, styles.half]}
          placeholder="Last name"
          placeholderTextColor={theme.colors.inkMuted}
          value={lastName}
          onChangeText={setLastName}
        />
      </View>
      <Pressable style={[styles.button, { backgroundColor: theme.colors.ink }]} onPress={handleSearch}>
        <Text style={[styles.buttonText, { color: theme.colors.surface }]}>Find My Table</Text>
      </Pressable>

      {state.status === 'loading' && <ActivityIndicator style={styles.result} color={theme.colors.ink} />}
      {state.status === 'found' && (
        <Text style={[styles.resultFound, { color: theme.colors.success }]}>
          You&apos;re seated at Table {state.table}
        </Text>
      )}
      {state.status === 'not-found' && (
        <Text style={[styles.resultNotFound, { color: theme.colors.danger }]}>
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
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
  },
  button: {
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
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
    textAlign: 'center',
  },
  resultNotFound: {
    marginTop: spacing.md,
    fontSize: fontSizes.sm,
    textAlign: 'center',
  },
});
