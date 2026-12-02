import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import type { TransitionStyle } from '../../types/wedding';

interface AnimatedSectionProps {
  transition?: TransitionStyle;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export default function AnimatedSection({ transition = 'fade', style, children }: AnimatedSectionProps) {
  if (transition === 'none') {
    return <View style={style}>{children}</View>;
  }

  const entering = transition === 'slide' ? SlideInRight.duration(500) : FadeIn.duration(600);

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
