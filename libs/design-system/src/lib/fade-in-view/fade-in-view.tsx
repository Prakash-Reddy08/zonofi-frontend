import React, { useEffect, useRef } from 'react';

import { View, Text, Animated } from 'react-native';

/* eslint-disable-next-line */
export interface FadeInViewProps {
  duration: number;
  children: JSX.Element;
}

export const FadeInView: React.FC<FadeInViewProps> = ({
  duration,
  children,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current; // Initial value for opacity: 0

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: duration,
      useNativeDriver: false,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
      }}
    >
      {children}
    </Animated.View>
  );
};
