import React, { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { palette, radii, spacing, fontSizes } from '../../theme';
import { uploadMediaFile, type MediaFolder } from '../../lib/media';

interface MediaListPickerProps {
  label: string;
  folder: MediaFolder;
  urls: string[];
  onChange: (urls: string[]) => void;
}

export default function MediaListPicker({ label, folder, urls, onChange }: MediaListPickerProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const addPhotos = async () => {
    setError('');
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('Photo library permission is required.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.85,
    });
    if (result.canceled) return;

    setUploading(true);
    try {
      const uploaded = await Promise.all(result.assets.map((asset) => uploadMediaFile(asset.uri, folder)));
      onChange([...urls, ...uploaded]);
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeAt = (index: number) => {
    onChange(urls.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
        {urls.map((url, index) => (
          <View key={url} style={styles.thumbWrapper}>
            <Image source={{ uri: url }} style={styles.thumb} contentFit="cover" />
            <Pressable style={styles.removeBadge} onPress={() => removeAt(index)}>
              <Text style={styles.removeText}>×</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <Pressable style={styles.button} onPress={addPhotos} disabled={uploading}>
        {uploading ? <ActivityIndicator color={palette.surface} /> : <Text style={styles.buttonText}>Add Photos</Text>}
      </Pressable>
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
  row: {
    marginBottom: spacing.sm,
  },
  thumbWrapper: {
    marginRight: spacing.sm,
  },
  thumb: {
    width: 90,
    height: 90,
    borderRadius: radii.sm,
  },
  removeBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: palette.danger,
    borderRadius: radii.pill,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: palette.surface,
    fontWeight: '700',
    lineHeight: 18,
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
  error: {
    marginTop: spacing.xs,
    fontSize: fontSizes.xs,
    color: palette.danger,
  },
});
