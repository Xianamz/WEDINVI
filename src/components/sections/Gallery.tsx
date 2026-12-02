import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { radii, spacing } from '../../theme';

interface GalleryProps {
  photos: string[];
}

export default function Gallery({ photos }: GalleryProps) {
  if (photos.length === 0) return null;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {photos.map((uri) => (
        <View key={uri} style={styles.frame}>
          <Image source={{ uri }} style={styles.photo} contentFit="cover" transition={200} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  frame: {
    width: 220,
    height: 280,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
});
