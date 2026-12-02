import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { useTheme } from '../context/ThemeContext';
import { radii, spacing } from '../theme';

interface BackgroundMusicPlayerProps {
  musicUrl: string;
}

export default function BackgroundMusicPlayer({ musicUrl }: BackgroundMusicPlayerProps) {
  const theme = useTheme();
  const [muted, setMuted] = useState(false);
  const player = useAudioPlayer(musicUrl || null);

  useEffect(() => {
    if (!musicUrl) return;
    // expo-audio's documented API mutates the player instance directly (it's a native shared object, not React state)
    // eslint-disable-next-line react-hooks/immutability
    player.loop = true;
    player.muted = muted;
    player.play();
    return () => player.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [musicUrl]);

  if (!musicUrl) return null;

  const toggleMute = () => {
    const next = !muted;
    // eslint-disable-next-line react-hooks/immutability
    player.muted = next;
    setMuted(next);
  };

  return (
    <Pressable style={[styles.button, { backgroundColor: theme.colors.overlay }]} onPress={toggleMute} hitSlop={10}>
      <Text style={styles.icon}>{muted ? '🔇' : '🎵'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.lg,
    zIndex: 10,
    borderRadius: radii.pill,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 18,
  },
});
