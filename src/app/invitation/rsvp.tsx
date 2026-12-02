import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import RsvpForm from '../../components/sections/RsvpForm';
import { palette, spacing, fontSizes } from '../../theme';

export default function RsvpScreen() {
  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>RSVP</Text>
        <View style={styles.spacer} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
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
  spacer: {
    width: 48,
  },
  content: {
    paddingBottom: spacing.xxl,
  },
  intro: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
});
