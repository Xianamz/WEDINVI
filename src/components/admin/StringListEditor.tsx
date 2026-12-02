import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';

interface StringListEditorProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export default function StringListEditor({ label, values, onChange, placeholder }: StringListEditorProps) {
  const theme = useTheme();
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
      <Text style={[styles.label, { color: theme.colors.ink }]}>{label}</Text>
      {values.map((value, index) => (
        <View key={`${value}-${index}`} style={[styles.row, { borderBottomColor: theme.colors.border }]}>
          <Text style={[styles.value, { color: theme.colors.ink }]}>{value}</Text>
          <Pressable onPress={() => removeAt(index)} hitSlop={8}>
            <Text style={[styles.remove, { color: theme.colors.danger }]}>Remove</Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.addRow}>
        <TextInput
          style={[
            styles.input,
            { borderColor: theme.colors.border, color: theme.colors.ink, backgroundColor: theme.colors.surface },
          ]}
          value={draft}
          onChangeText={setDraft}
          placeholder={placeholder ?? 'Add item'}
          placeholderTextColor={theme.colors.inkMuted}
          onSubmitEditing={addItem}
        />
        <Pressable style={[styles.addButton, { backgroundColor: theme.colors.ink }]} onPress={addItem}>
          <Text style={[styles.addButtonText, { color: theme.colors.surface }]}>Add</Text>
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
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
  },
  value: {
    flex: 1,
    fontSize: fontSizes.sm,
    paddingRight: spacing.sm,
  },
  remove: {
    fontSize: fontSizes.xs,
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
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSizes.sm,
  },
  addButton: {
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  addButtonText: {
    fontWeight: '600',
  },
});
