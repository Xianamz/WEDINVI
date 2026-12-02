import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import RsvpForm from '../../components/sections/RsvpForm';
import { useTheme } from '../../context/ThemeContext';
import { spacing, fontSizes } from '../../theme';

export default function RsvpScreen() {
  const theme = useTheme();
  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.back, { color: theme.colors.ink }]}>‹ Back</Text>
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>RSVP</Text>
        <View style={styles.spacer} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.intro, { color: theme.colors.inkMuted }]}>
          Please let us know if you&apos;ll be able to join us by filling out the form below.
        </Text>
        <RsvpForm />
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
  spacer: {
    width: 48,
  },
  content: {
    paddingBottom: spacing.xxl,
  },
  intro: {
    fontSize: fontSizes.sm,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
});
