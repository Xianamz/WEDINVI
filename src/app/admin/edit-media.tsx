import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import { useTheme } from '../../context/ThemeContext';
import { updateWeddingConfig } from '../../lib/weddingConfig';
import MediaPicker from '../../components/admin/MediaPicker';
import MediaListPicker from '../../components/admin/MediaListPicker';
import FormField from '../../components/admin/FormField';
import { FONT_OPTIONS } from '../../constants/fonts';
import { radii, spacing, fontSizes } from '../../theme';
import type { SectionKey, TransitionStyle, WeddingConfig, FontKey } from '../../types/wedding';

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

function ColorField({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
}) {
  return (
    <View style={styles.colorRow}>
      <View style={styles.colorFieldInput}>
        <FormField label={label} value={value} onChangeText={onChangeText} placeholder="#RRGGBB" autoCapitalize="none" />
      </View>
      <View style={[styles.swatch, { backgroundColor: /^#[0-9a-fA-F]{3,8}$/.test(value) ? value : 'transparent' }]} />
    </View>
  );
}

export default function EditMediaScreen() {
  const { config, loading } = useWeddingConfig();
  const theme = useTheme();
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

  const updateTheme = <K extends keyof WeddingConfig['theme']>(key: K, value: WeddingConfig['theme'][K]) => {
    update('theme', { ...draft.theme, [key]: value });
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
    <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.back, { color: theme.colors.ink }]}>‹ Back</Text>
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.ink }]}>Edit Media</Text>
        <Pressable onPress={handleSave} disabled={saving}>
          <Text style={[styles.save, { color: theme.colors.ink }]}>{saving ? 'Saving…' : 'Save'}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {saved && <Text style={[styles.savedBanner, { color: theme.colors.ink }]}>Saved!</Text>}

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Theme Colors</Text>
        <ColorField
          label="Primary Color (buttons & accents)"
          value={draft.theme.primaryColor}
          onChangeText={(v) => updateTheme('primaryColor', v)}
        />
        <ColorField
          label="Background Color"
          value={draft.theme.backgroundColor}
          onChangeText={(v) => updateTheme('backgroundColor', v)}
        />
        <ColorField
          label="Text Color"
          value={draft.theme.textColor}
          onChangeText={(v) => updateTheme('textColor', v)}
        />

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Font</Text>
        <View style={styles.fontGrid}>
          {FONT_OPTIONS.map((option) => {
            const active = draft.theme.fontFamily === option.key;
            return (
              <Pressable
                key={option.key}
                style={[
                  styles.fontChip,
                  { borderColor: theme.colors.border },
                  active && { backgroundColor: theme.colors.ink, borderColor: theme.colors.ink },
                ]}
                onPress={() => updateTheme('fontFamily', option.key as FontKey)}
              >
                <Text
                  style={[
                    styles.fontChipText,
                    { color: active ? theme.colors.surface : theme.colors.ink, fontFamily: option.family },
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Background & Music</Text>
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

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Photos</Text>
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

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Venue Photos</Text>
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

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Love Story Video</Text>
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

        <Text style={[styles.sectionHeading, { color: theme.colors.ink }]}>Section Transitions</Text>
        {SECTION_LABELS.map(([key, label]) => (
          <View key={key} style={styles.transitionRow}>
            <Text style={[styles.transitionLabel, { color: theme.colors.ink }]}>{label}</Text>
            <View style={styles.transitionOptions}>
              {TRANSITIONS.map((style) => {
                const active = (draft.sectionTransitions[key] ?? 'fade') === style;
                return (
                  <Pressable
                    key={style}
                    style={[
                      styles.transitionChip,
                      { borderColor: theme.colors.border },
                      active && { backgroundColor: theme.colors.ink, borderColor: theme.colors.ink },
                    ]}
                    onPress={() => setTransition(key, style)}
                  >
                    <Text style={[styles.transitionChipText, { color: active ? theme.colors.surface : theme.colors.ink }]}>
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
  save: {
    fontSize: fontSizes.md,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  savedBanner: {
    backgroundColor: '#E4EDE3',
    textAlign: 'center',
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    marginBottom: spacing.md,
  },
  sectionHeading: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  colorFieldInput: {
    flex: 1,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    marginBottom: spacing.md,
  },
  fontGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  fontChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  fontChipText: {
    fontSize: fontSizes.sm,
  },
  transitionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  transitionLabel: {
    fontSize: fontSizes.sm,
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
  },
  transitionChipText: {
    fontSize: fontSizes.xs,
    textTransform: 'capitalize',
  },
});
