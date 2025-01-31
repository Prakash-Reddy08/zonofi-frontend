import { colors, globalStyles } from '@zonofi/zono-app';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { Layout } from 'react-native-reanimated';

interface ContainerProps {
  children?: React.ReactNode | undefined;
  style?: StyleProp<ViewStyle>;
}

export const Container: React.FC<ContainerProps> = ({ children, style }) => (
  <Animated.View
    layout={Layout.springify().damping(20).stiffness(150)}
    style={[
      globalStyles.gap20,
      globalStyles.p16,
      globalStyles.borderRd12,
      globalStyles.borderWidth1,
      {
        backgroundColor: colors['lightTheme'].white,
        borderColor: colors['lightTheme'].snowColor,
      },
      style,
    ]}
  >
    {children}
  </Animated.View>
);
