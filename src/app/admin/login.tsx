import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { signInAdmin } from '../../lib/auth';
import { palette, radii, spacing, fontSizes } from '../../theme';

export default function AdminLoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignIn = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Enter your admin email and password.');
      return;
    }
    setSubmitting(true);
    try {
      await signInAdmin(email, password);
    } catch {
      setError('Sign in failed. Check your email and password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Pressable style={styles.back} onPress={() => router.replace('/')} hitSlop={12}>
          <Text style={styles.backText}>‹ Back to Invitation</Text>
        </Pressable>

        <Text style={styles.title}>Admin Sign In</Text>
        <Text style={styles.subtitle}>Manage your wedding invitation content and RSVPs.</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={palette.inkMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={palette.inkMuted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.button} onPress={handleSignIn} disabled={submitting}>
          {submitting ? <ActivityIndicator color={palette.surface} /> : <Text style={styles.buttonText}>Sign In</Text>}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: palette.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  back: {
    position: 'absolute',
    top: spacing.xxl,
    left: spacing.lg,
  },
  backText: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.ink,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    marginBottom: spacing.xl,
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
    marginBottom: spacing.sm,
  },
  error: {
    color: palette.danger,
    fontSize: fontSizes.sm,
    marginBottom: spacing.sm,
  },
  button: {
    marginTop: spacing.sm,
    backgroundColor: palette.ink,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    color: palette.surface,
    fontWeight: '700',
    fontSize: fontSizes.md,
  },
});
