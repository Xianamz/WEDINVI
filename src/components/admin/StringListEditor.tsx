import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { palette, radii, spacing, fontSizes } from '../../theme';

interface StringListEditorProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export default function StringListEditor({ label, values, onChange, placeholder }: StringListEditorProps) {
  const [draft, setDraft] = useState('');

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setDraft('');
  };

  const removeAt = (index: number) => onChange(values.filter((_, i) => i !== index));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {values.map((value, index) => (
        <View key={`${value}-${index}`} style={styles.row}>
          <Text style={styles.value}>{value}</Text>
          <Pressable onPress={() => removeAt(index)} hitSlop={8}>
            <Text style={styles.remove}>Remove</Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder={placeholder ?? 'Add item'}
          placeholderTextColor={palette.inkMuted}
          onSubmitEditing={addItem}
        />
        <Pressable style={styles.addButton} onPress={addItem}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
    color: palette.ink,
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  value: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: palette.ink,
    paddingRight: spacing.sm,
  },
  remove: {
    fontSize: fontSizes.xs,
    color: palette.danger,
    fontWeight: '600',
  },
  addRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.sm,
    color: palette.ink,
    backgroundColor: palette.surface,
  },
  addButton: {
    backgroundColor: palette.ink,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  addButtonText: {
    color: palette.surface,
    fontWeight: '600',
  },
});
