import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import type { FaqItem } from '../../types/wedding';

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const theme = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (faqs.length === 0) return null;

  return (
    <View style={styles.container}>
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <Pressable
            key={faq.question}
            style={[styles.item, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            onPress={() => setOpenIndex(open ? null : index)}
          >
            <View style={styles.questionRow}>
              <Text style={[styles.question, { color: theme.colors.ink }]}>{faq.question}</Text>
              <Text style={[styles.chevron, { color: theme.colors.inkMuted }]}>{open ? '−' : '+'}</Text>
            </View>
            {open && <Text style={[styles.answer, { color: theme.colors.inkMuted }]}>{faq.answer}</Text>}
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
    borderRadius: radii.md,
    borderWidth: 1,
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
    paddingRight: spacing.sm,
  },
  chevron: {
    fontSize: fontSizes.lg,
  },
  answer: {
    marginTop: spacing.sm,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
});
