import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

interface AppearAnimatedComponentProps {
  children: React.ReactNode;
  delay: number;
  trigger: boolean;
}

export const AppearAnimatedComponent: React.FC<
  AppearAnimatedComponentProps
> = ({ children, delay, trigger }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Reset the opacity value to 0 before starting the animation sequence
    opacity.setValue(0);

    Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.delay(delay),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [trigger, opacity, delay]);

  return (
    trigger && (
      <Animated.View
        style={{
          opacity: 1,
          // transform: [
          //   {
          //     translateY: opacity.interpolate({
          //       inputRange: [0, 1],
          //       outputRange: [-20, 0],
          //     }),
          //   },
          // ],
        }}
      >
        {children}
      </Animated.View>
    )
  );
};
