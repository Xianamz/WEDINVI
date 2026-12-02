import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import { updateWeddingConfig } from '../../lib/weddingConfig';
import MediaPicker from '../../components/admin/MediaPicker';
import MediaListPicker from '../../components/admin/MediaListPicker';
import FormField from '../../components/admin/FormField';
import { palette, radii, spacing, fontSizes } from '../../theme';
import type { SectionKey, TransitionStyle, WeddingConfig } from '../../types/wedding';

const SECTION_LABELS: [SectionKey, string][] = [
  ['hero', 'Hero'],
  ['countdown', 'Countdown'],
  ['scripture', 'Scripture / Quote'],
  ['gallery', 'Gallery'],
  ['video', 'Video'],
  ['venues', 'Venues'],
  ['dressCode', 'Dress Code'],
  ['entourage', 'Entourage'],
  ['giftNote', 'Gift Note'],
  ['reminders', 'Reminders'],
  ['faq', 'FAQs'],
];

const TRANSITIONS: TransitionStyle[] = ['fade', 'slide', 'none'];

export default function EditMediaScreen() {
  const { config, loading } = useWeddingConfig();
  const [draft, setDraft] = useState<WeddingConfig>(config);
  const [videoUrlInput, setVideoUrlInput] = useState(config.storyVideoUrl);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!loading && !initialized.current) {
      setDraft(config);
      setVideoUrlInput(config.storyVideoUrl);
      initialized.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  const update = <K extends keyof WeddingConfig>(key: K, value: WeddingConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const setTransition = (section: SectionKey, style: TransitionStyle) => {
    update('sectionTransitions', { ...draft.sectionTransitions, [section]: style });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateWeddingConfig({ ...draft, storyVideoUrl: videoUrlInput.trim() });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>Edit Media</Text>
        <Pressable onPress={handleSave} disabled={saving}>
          <Text style={styles.save}>{saving ? 'Saving…' : 'Save'}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {saved && <Text style={styles.savedBanner}>Saved!</Text>}

        <Text style={styles.sectionHeading}>Background & Music</Text>
        <MediaPicker
          label="Background Image"
          kind="image"
          folder="background"
          currentUrl={draft.backgroundImageUrl}
          onUploaded={(url) => update('backgroundImageUrl', url)}
        />
        <MediaPicker
          label="Background Music"
          kind="audio"
          folder="music"
          currentUrl={draft.backgroundMusicUrl}
          onUploaded={(url) => update('backgroundMusicUrl', url)}
        />

        <Text style={styles.sectionHeading}>Photos</Text>
        <MediaListPicker
          label="Hero / Journey Photos"
          folder="gallery"
          urls={draft.heroPhotos}
          onChange={(urls) => update('heroPhotos', urls)}
        />
        <MediaListPicker
          label="Gallery Photos"
          folder="gallery"
          urls={draft.galleryPhotos}
          onChange={(urls) => update('galleryPhotos', urls)}
        />

        <Text style={styles.sectionHeading}>Venue Photos</Text>
        <MediaPicker
          label="Ceremony Venue Photo"
          kind="image"
          folder="gallery"
          currentUrl={draft.ceremonyVenue.photoUrl}
          onUploaded={(url) => update('ceremonyVenue', { ...draft.ceremonyVenue, photoUrl: url })}
        />
        <MediaPicker
          label="Reception Venue Photo"
          kind="image"
          folder="gallery"
          currentUrl={draft.receptionVenue.photoUrl}
          onUploaded={(url) => update('receptionVenue', { ...draft.receptionVenue, photoUrl: url })}
        />

        <Text style={styles.sectionHeading}>Love Story Video</Text>
        <MediaPicker
          label="Upload a Video"
          kind="video"
          folder="video"
          currentUrl={draft.storyVideoUrl}
          onUploaded={(url) => {
            update('storyVideoUrl', url);
            setVideoUrlInput(url);
          }}
        />
        <FormField
          label="Or paste a direct video URL"
          value={videoUrlInput}
          onChangeText={setVideoUrlInput}
          placeholder="https://..."
          autoCapitalize="none"
        />

        <Text style={styles.sectionHeading}>Section Transitions</Text>
        {SECTION_LABELS.map(([key, label]) => (
          <View key={key} style={styles.transitionRow}>
            <Text style={styles.transitionLabel}>{label}</Text>
            <View style={styles.transitionOptions}>
              {TRANSITIONS.map((style) => {
                const active = (draft.sectionTransitions[key] ?? 'fade') === style;
                return (
                  <Pressable
                    key={style}
                    style={[styles.transitionChip, active && styles.transitionChipActive]}
                    onPress={() => setTransition(key, style)}
                  >
                    <Text style={[styles.transitionChipText, active && styles.transitionChipTextActive]}>
                      {style}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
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
  save: {
    fontSize: fontSizes.md,
    color: palette.ink,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  savedBanner: {
    backgroundColor: '#E4EDE3',
    color: palette.ink,
    textAlign: 'center',
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    marginBottom: spacing.md,
  },
  sectionHeading: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.ink,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  transitionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  transitionLabel: {
    fontSize: fontSizes.sm,
    color: palette.ink,
  },
  transitionOptions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  transitionChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: palette.border,
  },
  transitionChipActive: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
  },
  transitionChipText: {
    fontSize: fontSizes.xs,
    color: palette.ink,
    textTransform: 'capitalize',
  },
  transitionChipTextActive: {
    color: palette.surface,
  },
});
