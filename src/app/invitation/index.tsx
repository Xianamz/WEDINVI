import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import { useTheme } from '../../context/ThemeContext';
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
import { spacing, fontSizes } from '../../theme';

export default function InvitationScreen() {
  const { config } = useWeddingConfig();
  const theme = useTheme();
  const t = config.sectionTransitions;

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>
      <BackgroundMusicPlayer musicUrl={config.backgroundMusicUrl} />
      <ScrollView contentContainerStyle={styles.content}>
        <AnimatedSection transition={t.hero}>
          <View style={styles.hero}>
            <Text style={[styles.heroNames, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
              {config.coupleNames}
            </Text>
            <Text style={[styles.heroDate, { color: theme.colors.ink }]}>
              {new Date(config.weddingDateISO).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            <Text style={[styles.heroLocation, { color: theme.colors.inkMuted }]}>{config.location}</Text>
            <Text style={[styles.hashtag, { color: theme.colors.inkMuted }]}>{config.hashtag}</Text>
          </View>
        </AnimatedSection>

        <AnimatedSection transition={t.countdown}>
          <CountdownTimer targetDateISO={config.weddingDateISO} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.scripture}>
          <Text style={[styles.scripture, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            {config.scriptureVerse}
          </Text>
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.gallery}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            A Taste of Our Journey
          </Text>
          <Gallery photos={config.heroPhotos.length ? config.heroPhotos : config.galleryPhotos} />
        </AnimatedSection>

        <SectionDivider />

        {config.storyVideoUrl ? (
          <AnimatedSection transition={t.video}>
            <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
              Our Story in Motion
            </Text>
            <VideoPlayer videoUrl={config.storyVideoUrl} />
          </AnimatedSection>
        ) : null}

        <SectionDivider />

        <AnimatedSection transition={t.venues}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            When &amp; Where
          </Text>
          <View style={styles.venueColumn}>
            <VenueCard label="Ceremony" venue={config.ceremonyVenue} />
            <VenueCard label="Reception" venue={config.receptionVenue} />
          </View>
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.dressCode}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            Dress Code
          </Text>
          <DressCode dressCode={config.dressCode} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.entourage}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            Our Entourage
          </Text>
          <Entourage entourage={config.entourage} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.giftNote}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            With Love
          </Text>
          <Text style={[styles.giftNote, { color: theme.colors.inkMuted }]}>{config.giftNote}</Text>
        </AnimatedSection>

        <SectionDivider />

        <View style={styles.ctaRow}>
          <Link href="/invitation/rsvp" asChild>
            <Pressable style={[styles.ctaButton, { backgroundColor: theme.colors.ink }]}>
              <Text style={[styles.ctaButtonText, { color: theme.colors.surface }]}>RSVP</Text>
            </Pressable>
          </Link>
          <Link href="/invitation/table-lookup" asChild>
            <Pressable style={[styles.ctaButton, styles.ctaButtonOutline, { borderColor: theme.colors.ink }]}>
              <Text style={[styles.ctaButtonText, { color: theme.colors.ink }]}>Find My Table</Text>
            </Pressable>
          </Link>
        </View>

        <SectionDivider />

        <AnimatedSection transition={t.reminders}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>
            Good to Know
          </Text>
          <Reminders reminders={config.reminders} />
        </AnimatedSection>

        <SectionDivider />

        <AnimatedSection transition={t.faq}>
          <Text style={[styles.sectionTitle, { color: theme.colors.ink, fontFamily: theme.fontFamily }]}>FAQs</Text>
          <FaqAccordion faqs={config.faqs} />
        </AnimatedSection>

        <View style={styles.footer}>
          <Text style={[styles.hashtag, { color: theme.colors.inkMuted }]}>{config.hashtag}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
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
    textAlign: 'center',
  },
  heroDate: {
    fontSize: fontSizes.md,
    marginTop: spacing.xs,
  },
  heroLocation: {
    fontSize: fontSizes.sm,
    marginTop: 2,
  },
  hashtag: {
    fontSize: fontSizes.sm,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  scripture: {
    fontSize: fontSizes.md,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: spacing.xl,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  venueColumn: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  giftNote: {
    fontSize: fontSizes.sm,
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
    borderRadius: 999,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  ctaButtonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  ctaButtonText: {
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
});
