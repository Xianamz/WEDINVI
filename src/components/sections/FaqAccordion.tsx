import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { palette, radii, spacing, fontSizes } from '../../theme';
import type { FaqItem } from '../../types/wedding';

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (faqs.length === 0) return null;

  return (
    <View style={styles.container}>
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <Pressable
            key={faq.question}
            style={styles.item}
            onPress={() => setOpenIndex(open ? null : index)}
          >
            <View style={styles.questionRow}>
              <Text style={styles.question}>{faq.question}</Text>
              <Text style={styles.chevron}>{open ? '−' : '+'}</Text>
            </View>
            {open && <Text style={styles.answer}>{faq.answer}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  item: {
    backgroundColor: palette.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    flex: 1,
    fontSize: fontSizes.md,
    fontWeight: '600',
    color: palette.ink,
    paddingRight: spacing.sm,
  },
  chevron: {
    fontSize: fontSizes.lg,
    color: palette.inkMuted,
  },
  answer: {
    marginTop: spacing.sm,
    fontSize: fontSizes.sm,
    color: palette.inkMuted,
    lineHeight: 20,
  },
});
