import React, { PropsWithChildren, useEffect, useRef } from 'react';
import { Animated } from 'react-native';

type AppearAnimatedComponentProps = PropsWithChildren<{
  delay: number;
  trigger: boolean;
}>;

export const AppearAnimatedComponent: React.FC<
  AppearAnimatedComponentProps
> = ({ children, delay, trigger }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  // useEffect(() => {
  //   Animated.sequence([
  //     Animated.timing(opacity, {
  //       toValue: 1,
  //       duration: 500,
  //       useNativeDriver: true,
  //     }),
  //     Animated.delay(delay),
  //     Animated.timing(opacity, {
  //       toValue: 0,
  //       duration: 500,
  //       useNativeDriver: true,
  //     }),
  //   ]).start();
  // }, [trigger]);

  return (
    trigger && (
      <Animated.View
        style={{
          opacity: 1,
          //   transform: [
          //     {
          //       translateY: opacity.interpolate({
          //         inputRange: [0, 1],
          //         outputRange: [-20, 0],
          //       }),
          //     },
          //   ],
        }}
      >
        {children}
      </Animated.View>
    )
  );
};
