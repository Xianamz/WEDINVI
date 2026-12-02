import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useTheme } from '../../context/ThemeContext';
import { radii, spacing } from '../../theme';

interface VideoPlayerProps {
  videoUrl: string;
}

export default function VideoPlayer({ videoUrl }: VideoPlayerProps) {
  const theme = useTheme();
  const [muted, setMuted] = useState(true);
  const player = useVideoPlayer(videoUrl, (instance) => {
    instance.loop = true;
    instance.muted = true;
    instance.play();
  });

  if (!videoUrl) return null;

  const toggleMute = () => {
    const nextMuted = !muted;
    // expo-video's documented API mutates the player instance directly (it's a native shared object, not React state)
    // eslint-disable-next-line react-hooks/immutability
    player.muted = nextMuted;
    setMuted(nextMuted);
  };

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.colors.ink }]}>
      <VideoView style={styles.video} player={player} nativeControls={false} contentFit="cover" />
      <Pressable style={[styles.muteButton, { backgroundColor: theme.colors.overlay }]} onPress={toggleMute} hitSlop={10}>
        <Text style={styles.muteIcon}>{muted ? '🔇' : '🔊'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.lg,
    overflow: 'hidden',
    aspectRatio: 16 / 9,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  muteButton: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    borderRadius: radii.pill,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  muteIcon: {
    fontSize: 18,
  },
});
