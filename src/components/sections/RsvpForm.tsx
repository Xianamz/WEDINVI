import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import { submitRsvp } from '../../lib/rsvp';
import { subscribeToGuestList, isNameOnGuestList } from '../../lib/guestList';
import { consumePendingGuest } from '../../lib/pendingGuest';
import type { GuestListEntry } from '../../types/wedding';

export default function RsvpForm() {
  const theme = useTheme();
  const [guestList, setGuestList] = useState<GuestListEntry[]>([]);
  const [pendingGuest] = useState(() => consumePendingGuest());
  const [firstName, setFirstName] = useState(pendingGuest?.firstName ?? '');
  const [lastName, setLastName] = useState(pendingGuest?.lastName ?? '');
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
        <Text style={[styles.confirmationTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
          Thank you!
        </Text>
        <Text style={[styles.confirmationBody, { color: theme.colors.inkMuted }]}>
          {attending
            ? "Your RSVP has been recorded. We can't wait to celebrate with you!"
            : "Your RSVP has been recorded. You'll be missed!"}
        </Text>
      </View>
    );
  }

  const inputStyle = [
    styles.input,
    { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
  ];

  return (
    <View style={styles.form}>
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
      <TextInput
        style={inputStyle}
        placeholder="Email (optional)"
        placeholderTextColor={theme.colors.inkMuted}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={[styles.label, { color: theme.colors.inkMuted }]}>Will you be attending?</Text>
      <View style={styles.row}>
        <Pressable
          style={[
            styles.choice,
            { borderColor: theme.colors.border },
            attending === true && { backgroundColor: theme.colors.ink, borderColor: theme.colors.ink },
          ]}
          onPress={() => setAttending(true)}
        >
          <Text style={[styles.choiceText, { color: attending === true ? theme.colors.surface : theme.colors.ink }]}>
            Joyfully Accept
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.choice,
            { borderColor: theme.colors.border },
            attending === false && { backgroundColor: theme.colors.ink, borderColor: theme.colors.ink },
          ]}
          onPress={() => setAttending(false)}
        >
          <Text style={[styles.choiceText, { color: attending === false ? theme.colors.surface : theme.colors.ink }]}>
            Regretfully Decline
          </Text>
        </Pressable>
      </View>

      {attending && (
        <>
          <Text style={[styles.label, { color: theme.colors.inkMuted }]}>Number of guests (including you)</Text>
          <TextInput style={inputStyle} keyboardType="number-pad" value={guestCount} onChangeText={setGuestCount} />
        </>
      )}

      <TextInput
        style={[...inputStyle, styles.multiline]}
        placeholder="Leave a message for the couple (optional)"
        placeholderTextColor={theme.colors.inkMuted}
        multiline
        numberOfLines={4}
        value={message}
        onChangeText={setMessage}
      />

      {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}

      <Pressable style={[styles.submit, { backgroundColor: theme.colors.ink }]} onPress={handleSubmit} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={theme.colors.surface} />
        ) : (
          <Text style={[styles.submitText, { color: theme.colors.surface }]}>Send RSVP</Text>
        )}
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
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
  },
  multiline: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: fontSizes.sm,
    marginTop: spacing.sm,
  },
  choice: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  choiceText: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  error: {
    fontSize: fontSizes.sm,
  },
  submit: {
    marginTop: spacing.md,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  submitText: {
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
    marginBottom: spacing.sm,
  },
  confirmationBody: {
    fontSize: fontSizes.md,
    textAlign: 'center',
  },
});
