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
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';

export default function AdminLoginScreen() {
  const theme = useTheme();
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
      style={[styles.flex, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Pressable style={styles.back} onPress={() => router.replace('/')} hitSlop={12}>
          <Text style={[styles.backText, { color: theme.colors.inkMuted }]}>‹ Back to Invitation</Text>
        </Pressable>

        <Text style={[styles.title, { color: theme.colors.ink }]}>Admin Sign In</Text>
        <Text style={[styles.subtitle, { color: theme.colors.inkMuted }]}>
          Manage your wedding invitation content and RSVPs.
        </Text>

        <TextInput
          style={[
            styles.input,
            { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
          ]}
          placeholder="Email"
          placeholderTextColor={theme.colors.inkMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={[
            styles.input,
            { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
          ]}
          placeholder="Password"
          placeholderTextColor={theme.colors.inkMuted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}

        <Pressable style={[styles.button, { backgroundColor: theme.colors.ink }]} onPress={handleSignIn} disabled={submitting}>
          {submitting ? (
            <ActivityIndicator color={theme.colors.surface} />
          ) : (
            <Text style={[styles.buttonText, { color: theme.colors.surface }]}>Sign In</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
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
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSizes.sm,
    marginBottom: spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.md,
    marginBottom: spacing.sm,
  },
  error: {
    fontSize: fontSizes.sm,
    marginBottom: spacing.sm,
  },
  button: {
    marginTop: spacing.sm,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '700',
    fontSize: fontSizes.md,
  },
});
