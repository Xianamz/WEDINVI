import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing, fontSizes } from '../../theme';
import { uploadMediaFile, type MediaFolder } from '../../lib/media';

interface MediaPickerProps {
  label: string;
  kind: 'image' | 'video' | 'audio';
  folder: MediaFolder;
  currentUrl?: string;
  onUploaded: (url: string) => void;
}

export default function MediaPicker({ label, kind, folder, currentUrl, onUploaded }: MediaPickerProps) {
  const theme = useTheme();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const pickAndUpload = async () => {
    setError('');
    try {
      let localUri: string | null = null;

      if (kind === 'audio') {
        const result = await DocumentPicker.getDocumentAsync({ type: 'audio/*' });
        if (!result.canceled) localUri = result.assets[0].uri;
      } else {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          setError('Photo library permission is required.');
          return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: kind === 'video' ? ['videos'] : ['images'],
          quality: 0.85,
        });
        if (!result.canceled) localUri = result.assets[0].uri;
      }

      if (!localUri) return;

      setUploading(true);
      setProgress(0);
      const url = await uploadMediaFile(localUri, folder, { onProgress: setProgress });
      onUploaded(url);
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.colors.ink }]}>{label}</Text>
      {kind === 'image' && currentUrl ? (
        <Image source={{ uri: currentUrl }} style={styles.preview} contentFit="cover" />
      ) : null}
      {kind !== 'image' && currentUrl ? (
        <Text style={[styles.currentUrl, { color: theme.colors.inkMuted }]}>{currentUrl}</Text>
      ) : null}

      <Pressable style={[styles.button, { backgroundColor: theme.colors.ink }]} onPress={pickAndUpload} disabled={uploading}>
        {uploading ? (
          <ActivityIndicator color={theme.colors.surface} />
        ) : (
          <Text style={[styles.buttonText, { color: theme.colors.surface }]}>{currentUrl ? 'Replace' : 'Upload'}</Text>
        )}
      </Pressable>
      {uploading && <Text style={[styles.progress, { color: theme.colors.inkMuted }]}>{Math.round(progress * 100)}%</Text>}
      {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}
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
  preview: {
    width: '100%',
    height: 160,
    borderRadius: radii.md,
    marginBottom: spacing.xs,
  },
  currentUrl: {
    fontSize: fontSizes.xs,
    marginBottom: spacing.xs,
  },
  button: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  buttonText: {
    fontWeight: '600',
    fontSize: fontSizes.sm,
  },
  progress: {
    marginTop: spacing.xs,
    fontSize: fontSizes.xs,
  },
  error: {
    marginTop: spacing.xs,
    fontSize: fontSizes.xs,
  },
});
