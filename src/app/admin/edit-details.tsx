import React, { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useWeddingConfig } from '../../context/WeddingConfigContext';
import { updateWeddingConfig } from '../../lib/weddingConfig';
import FormField from '../../components/admin/FormField';
import StringListEditor from '../../components/admin/StringListEditor';
import { palette, radii, spacing, fontSizes } from '../../theme';
import type { WeddingConfig, FaqItem } from '../../types/wedding';

function toDateInputValue(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export default function EditDetailsScreen() {
  const { config, loading } = useWeddingConfig();
  const [draft, setDraft] = useState<WeddingConfig>(config);
  const [dateInput, setDateInput] = useState(toDateInputValue(config.weddingDateISO));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!loading && !initialized.current) {
      setDraft(config);
      setDateInput(toDateInputValue(config.weddingDateISO));
      initialized.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  const update = <K extends keyof WeddingConfig>(key: K, value: WeddingConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const parsedDate = new Date(dateInput);
      const weddingDateISO = Number.isNaN(parsedDate.getTime()) ? draft.weddingDateISO : parsedDate.toISOString();
      await updateWeddingConfig({ ...draft, weddingDateISO });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const updateFaq = (index: number, field: keyof FaqItem, value: string) => {
    const next = [...draft.faqs];
    next[index] = { ...next[index], [field]: value };
    update('faqs', next);
  };

  const removeFaq = (index: number) => update('faqs', draft.faqs.filter((_, i) => i !== index));
  const addFaq = () => update('faqs', [...draft.faqs, { question: '', answer: '' }]);

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>Edit Details</Text>
        <Pressable onPress={handleSave} disabled={saving}>
          <Text style={styles.save}>{saving ? 'Saving…' : 'Save'}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {saved && <Text style={styles.savedBanner}>Saved!</Text>}

        <Text style={styles.sectionHeading}>Basics</Text>
        <FormField label="Couple Names" value={draft.coupleNames} onChangeText={(v) => update('coupleNames', v)} />
        <FormField
          label="Wedding Date (YYYY-MM-DD)"
          value={dateInput}
          onChangeText={setDateInput}
          placeholder="2026-05-16"
        />
        <FormField label="Location" value={draft.location} onChangeText={(v) => update('location', v)} />
        <FormField label="Hashtag" value={draft.hashtag} onChangeText={(v) => update('hashtag', v)} />
        <FormField
          label="Scripture / Quote"
          value={draft.scriptureVerse}
          onChangeText={(v) => update('scriptureVerse', v)}
          multiline
        />
        <FormField label="Accent Color (hex)" value={draft.accentColor} onChangeText={(v) => update('accentColor', v)} />

        <Text style={styles.sectionHeading}>Ceremony Venue</Text>
        <FormField
          label="Name"
          value={draft.ceremonyVenue.name}
          onChangeText={(v) => update('ceremonyVenue', { ...draft.ceremonyVenue, name: v })}
        />
        <FormField
          label="Address"
          value={draft.ceremonyVenue.address}
          onChangeText={(v) => update('ceremonyVenue', { ...draft.ceremonyVenue, address: v })}
        />
        <FormField
          label="Time"
          value={draft.ceremonyVenue.time}
          onChangeText={(v) => update('ceremonyVenue', { ...draft.ceremonyVenue, time: v })}
        />

        <Text style={styles.sectionHeading}>Reception Venue</Text>
        <FormField
          label="Name"
          value={draft.receptionVenue.name}
          onChangeText={(v) => update('receptionVenue', { ...draft.receptionVenue, name: v })}
        />
        <FormField
          label="Address"
          value={draft.receptionVenue.address}
          onChangeText={(v) => update('receptionVenue', { ...draft.receptionVenue, address: v })}
        />
        <FormField
          label="Time"
          value={draft.receptionVenue.time}
          onChangeText={(v) => update('receptionVenue', { ...draft.receptionVenue, time: v })}
        />

        <Text style={styles.sectionHeading}>Dress Code</Text>
        <FormField
          label="Description"
          value={draft.dressCode.description}
          onChangeText={(v) => update('dressCode', { ...draft.dressCode, description: v })}
          multiline
        />
        <StringListEditor
          label="Color Swatches (hex codes)"
          values={draft.dressCode.swatches}
          onChange={(v) => update('dressCode', { ...draft.dressCode, swatches: v })}
          placeholder="#B5654A"
        />

        <Text style={styles.sectionHeading}>Entourage</Text>
        <FormField
          label="Best Man"
          value={draft.entourage.bestMan}
          onChangeText={(v) => update('entourage', { ...draft.entourage, bestMan: v })}
        />
        <FormField
          label="Maid of Honor"
          value={draft.entourage.maidOfHonor}
          onChangeText={(v) => update('entourage', { ...draft.entourage, maidOfHonor: v })}
        />
        <StringListEditor
          label="Parents of the Groom"
          values={draft.entourage.parentsOfGroom}
          onChange={(v) => update('entourage', { ...draft.entourage, parentsOfGroom: v })}
        />
        <StringListEditor
          label="Parents of the Bride"
          values={draft.entourage.parentsOfBride}
          onChange={(v) => update('entourage', { ...draft.entourage, parentsOfBride: v })}
        />
        <StringListEditor
          label="Principal Sponsors"
          values={draft.entourage.principalSponsors}
          onChange={(v) => update('entourage', { ...draft.entourage, principalSponsors: v })}
        />
        <StringListEditor
          label="Groomsmen"
          values={draft.entourage.groomsmen}
          onChange={(v) => update('entourage', { ...draft.entourage, groomsmen: v })}
        />
        <StringListEditor
          label="Bridesmaids"
          values={draft.entourage.bridesmaids}
          onChange={(v) => update('entourage', { ...draft.entourage, bridesmaids: v })}
        />
        <StringListEditor
          label="Flower Girls"
          values={draft.entourage.flowerGirls}
          onChange={(v) => update('entourage', { ...draft.entourage, flowerGirls: v })}
        />
        <StringListEditor
          label="Item Bearers"
          values={draft.entourage.itemBearers}
          onChange={(v) => update('entourage', { ...draft.entourage, itemBearers: v })}
        />
        <StringListEditor
          label="Candle Sponsors"
          values={draft.entourage.candleSponsors}
          onChange={(v) => update('entourage', { ...draft.entourage, candleSponsors: v })}
        />
        <StringListEditor
          label="Veil Sponsors"
          values={draft.entourage.veilSponsors}
          onChange={(v) => update('entourage', { ...draft.entourage, veilSponsors: v })}
        />
        <StringListEditor
          label="Cord Sponsors"
          values={draft.entourage.cordSponsors}
          onChange={(v) => update('entourage', { ...draft.entourage, cordSponsors: v })}
        />

        <Text style={styles.sectionHeading}>Gift Note</Text>
        <FormField label="Message" value={draft.giftNote} onChangeText={(v) => update('giftNote', v)} multiline />

        <Text style={styles.sectionHeading}>Reminders</Text>
        <StringListEditor label="Reminders" values={draft.reminders} onChange={(v) => update('reminders', v)} />

        <Text style={styles.sectionHeading}>FAQs</Text>
        {draft.faqs.map((faq, index) => (
          <View key={index} style={styles.faqCard}>
            <TextInput
              style={styles.faqInput}
              placeholder="Question"
              placeholderTextColor={palette.inkMuted}
              value={faq.question}
              onChangeText={(v) => updateFaq(index, 'question', v)}
            />
            <TextInput
              style={[styles.faqInput, styles.faqAnswer]}
              placeholder="Answer"
              placeholderTextColor={palette.inkMuted}
              multiline
              value={faq.answer}
              onChangeText={(v) => updateFaq(index, 'answer', v)}
            />
            <Pressable onPress={() => removeFaq(index)}>
              <Text style={styles.removeFaq}>Remove FAQ</Text>
            </Pressable>
          </View>
        ))}
        <Pressable style={styles.addFaqButton} onPress={addFaq}>
          <Text style={styles.addFaqButtonText}>+ Add FAQ</Text>
        </Pressable>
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
  faqCard: {
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  faqInput: {
    fontSize: fontSizes.sm,
    color: palette.ink,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  faqAnswer: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  removeFaq: {
    fontSize: fontSizes.xs,
    color: palette.danger,
    fontWeight: '600',
  },
  addFaqButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  addFaqButtonText: {
    fontSize: fontSizes.sm,
    color: palette.ink,
    fontWeight: '600',
  },
});
