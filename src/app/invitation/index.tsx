import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import BackgroundMusicPlayer from '../../components/BackgroundMusicPlayer';
import AnimatedSection from '../../components/sections/AnimatedSection';
import SectionDivider from '../../components/sections/SectionDivider';
import CountdownTimer from '../../components/sections/CountdownTimer';
import Gallery from '../../components/sections/Gallery';
import VideoPlayer from '../../components/sections/VideoPlayer';
import VenueCard from '../../components/sections/VenueCard';
import DressCode from '../../components/sections/DressCode';
import Entourage from '../../components/sections/Entourage';
import Reminders from '../../components/sections/Reminders';
import FaqAccordion from '../../components/sections/FaqAccordion';
import { palette, spacing, fontSizes } from '../../theme';

export default function InvitationScreen() {
  const { config } = useWeddingConfig();
  const t = config.sectionTransitions;

  return (
    <View style={styles.flex}>
      <BackgroundMusicPlayer musicUrl={config.backgroundMusicUrl} />
      <ScrollView contentContainerStyle={styles.content}>
        <AnimatedSection transition={t.hero}>
          <View style={styles.hero}>
            <Text style={styles.heroNames}>{config.coupleNames}</Text>
            <Text style={styles.heroDate}>
              {new Date(config.weddingDateISO).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            <Text style={styles.heroLocation}>{config.location}</Text>
            <Text style={styles.hashtag}>{config.hashtag}</Text>
          </View>
        </AnimatedSection>

        <AnimatedSection transition={t.countdown}>
          <CountdownTimer targetDateISO={config.weddingDateISO} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.scripture}>
          <Text style={styles.scripture}>{config.scriptureVerse}</Text>
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.gallery}>
          <Text style={styles.sectionTitle}>A Taste of Our Journey</Text>
          <Gallery photos={config.heroPhotos.length ? config.heroPhotos : config.galleryPhotos} />
        </AnimatedSection>

        <SectionDivider />

        {config.storyVideoUrl ? (
          <AnimatedSection transition={t.video}>
            <Text style={styles.sectionTitle}>Our Story in Motion</Text>
            <VideoPlayer videoUrl={config.storyVideoUrl} />
          </AnimatedSection>
        ) : null}

        <SectionDivider />

        <AnimatedSection transition={t.venues}>
          <Text style={styles.sectionTitle}>When & Where</Text>
          <View style={styles.venueColumn}>
            <VenueCard label="Ceremony" venue={config.ceremonyVenue} />
            <VenueCard label="Reception" venue={config.receptionVenue} />
          </View>
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.dressCode}>
          <Text style={styles.sectionTitle}>Dress Code</Text>
          <DressCode dressCode={config.dressCode} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.entourage}>
          <Text style={styles.sectionTitle}>Our Entourage</Text>
          <Entourage entourage={config.entourage} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.giftNote}>
          <Text style={styles.sectionTitle}>With Love</Text>
          <Text style={styles.giftNote}>{config.giftNote}</Text>
        </AnimatedSection>

        <SectionDivider />

        <View style={styles.ctaRow}>
          <Link href="/invitation/rsvp" asChild>
            <Pressable style={styles.ctaButton}>
              <Text style={styles.ctaButtonText}>RSVP</Text>
            </Pressable>
          </Link>
          <Link href="/invitation/table-lookup" asChild>
            <Pressable style={[styles.ctaButton, styles.ctaButtonOutline]}>
              <Text style={[styles.ctaButtonText, styles.ctaButtonOutlineText]}>Find My Table</Text>
            </Pressable>
          </Link>
        </View>

        <SectionDivider />

        <AnimatedSection transition={t.reminders}>
          <Text style={styles.sectionTitle}>Good to Know</Text>
          <Reminders reminders={config.reminders} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.faq}>
          <Text style={styles.sectionTitle}>FAQs</Text>
          <FaqAccordion faqs={config.faqs} />
        </AnimatedSection>

        <View style={styles.footer}>
          <Text style={styles.hashtag}>{config.hashtag}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingVertical: spacing.xxl,
  },
  hero: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  heroNames: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.ink,
    textAlign: 'center',
  },
  heroDate: {
    fontSize: fontSizes.md,
    color: palette.ink,
    marginTop: spacing.xs,
  },
  heroLocation: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    marginTop: 2,
  },
  hashtag: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  scripture: {
    fontSize: fontSizes.md,
    color: palette.ink,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: spacing.xl,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.ink,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  venueColumn: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  giftNote: {
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
    lineHeight: 22,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  ctaButton: {
    flex: 1,
    backgroundColor: palette.ink,
    borderRadius: 999,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  ctaButtonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: palette.ink,
  },
  ctaButtonText: {
    color: palette.surface,
    fontWeight: '700',
  },
  ctaButtonOutlineText: {
    color: palette.ink,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
});
