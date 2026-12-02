import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { palette, radii, spacing, fontSizes } from '../../theme';
import { uploadMediaFile, type MediaFolder } from '../../lib/media';

interface MediaPickerProps {
  label: string;
  kind: 'image' | 'video' | 'audio';
  folder: MediaFolder;
  currentUrl?: string;
  onUploaded: (url: string) => void;
}

export default function MediaPicker({ label, kind, folder, currentUrl, onUploaded }: MediaPickerProps) {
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
      <Text style={styles.label}>{label}</Text>
      {kind === 'image' && currentUrl ? (
        <Image source={{ uri: currentUrl }} style={styles.preview} contentFit="cover" />
      ) : null}
      {kind !== 'image' && currentUrl ? <Text style={styles.currentUrl}>{currentUrl}</Text> : null}

      <Pressable style={styles.button} onPress={pickAndUpload} disabled={uploading}>
        {uploading ? (
          <ActivityIndicator color={palette.surface} />
        ) : (
          <Text style={styles.buttonText}>{currentUrl ? 'Replace' : 'Upload'}</Text>
        )}
      </Pressable>
      {uploading && <Text style={styles.progress}>{Math.round(progress * 100)}%</Text>}
      {error ? <Text style={styles.error}>{error}</Text> : null}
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
  preview: {
    width: '100%',
    height: 160,
    borderRadius: radii.md,
    marginBottom: spacing.xs,
  },
  currentUrl: {
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
    marginBottom: spacing.xs,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: palette.ink,
    borderRadius: radii.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  buttonText: {
    color: palette.surface,
    fontWeight: '600',
    fontSize: fontSizes.sm,
  },
  progress: {
    marginTop: spacing.xs,
    fontSize: fontSizes.xs,
    color: palette.inkMuted,
  },
  error: {
    marginTop: spacing.xs,
    fontSize: fontSizes.xs,
    color: palette.danger,
  },
});
