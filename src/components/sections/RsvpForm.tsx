import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { palette, radii, spacing, fontSizes } from '../../theme';
import { submitRsvp } from '../../lib/rsvp';
import { subscribeToGuestList, isNameOnGuestList } from '../../lib/guestList';
import type { GuestListEntry } from '../../types/wedding';

export default function RsvpForm() {
  const [guestList, setGuestList] = useState<GuestListEntry[]>([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guestCount, setGuestCount] = useState('1');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => subscribeToGuestList(setGuestList, () => setGuestList([])), []);

  const handleSubmit = async () => {
    setError('');
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (attending === null) {
      setError('Please let us know if you can attend.');
      return;
    }
    if (guestList.length > 0 && !isNameOnGuestList(guestList, firstName, lastName)) {
      setError("We couldn't find that name on our guest list. Please check the spelling, or contact the couple.");
      return;
    }

    setSubmitting(true);
    try {
      await submitRsvp({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        attending,
        guestCount: Math.max(1, parseInt(guestCount, 10) || 1),
        message: message.trim(),
      });
      setSubmitted(true);
    } catch {
      setError('Something went wrong submitting your RSVP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <View style={styles.confirmation}>
        <Text style={styles.confirmationTitle}>Thank you!</Text>
        <Text style={styles.confirmationBody}>
          {attending
            ? "Your RSVP has been recorded. We can't wait to celebrate with you!"
            : "Your RSVP has been recorded. You'll be missed!"}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.form}>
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
      <TextInput
        style={styles.input}
        placeholder="Email (optional)"
        placeholderTextColor={palette.inkMuted}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Will you be attending?</Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.choice, attending === true && styles.choiceSelected]}
          onPress={() => setAttending(true)}
        >
          <Text style={[styles.choiceText, attending === true && styles.choiceTextSelected]}>
            Joyfully Accept
          </Text>
        </Pressable>
        <Pressable
          style={[styles.choice, attending === false && styles.choiceSelected]}
          onPress={() => setAttending(false)}
        >
          <Text style={[styles.choiceText, attending === false && styles.choiceTextSelected]}>
            Regretfully Decline
          </Text>
        </Pressable>
      </View>

      {attending && (
        <>
          <Text style={styles.label}>Number of guests (including you)</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            value={guestCount}
            onChangeText={setGuestCount}
          />
        </>
      )}

      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Leave a message for the couple (optional)"
        placeholderTextColor={palette.inkMuted}
        multiline
        numberOfLines={4}
        value={message}
        onChangeText={setMessage}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.submit} onPress={handleSubmit} disabled={submitting}>
        {submitting ? <ActivityIndicator color={palette.surface} /> : <Text style={styles.submitText}>Send RSVP</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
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
  multiline: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    marginTop: spacing.sm,
  },
  choice: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
  },
  choiceSelected: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
  },
  choiceText: {
    fontSize: fontSizes.sm,
    color: palette.ink,
    fontWeight: '600',
  },
  choiceTextSelected: {
    color: palette.surface,
  },
  error: {
    color: palette.danger,
    fontSize: fontSizes.sm,
  },
  submit: {
    marginTop: spacing.md,
    backgroundColor: palette.ink,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  submitText: {
    color: palette.surface,
    fontSize: fontSizes.md,
    fontWeight: '700',
  },
  confirmation: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  confirmationTitle: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.ink,
    marginBottom: spacing.sm,
  },
  confirmationBody: {
    fontSize: fontSizes.md,
    color: palette.inkMuted,
    textAlign: 'center',
  },
});
