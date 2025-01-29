import { colors, globalStyles } from '../../../../styles';
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

interface ContainerProps {
  children?: React.ReactNode | undefined;
  style?: StyleProp<ViewStyle>;
}

export const Container: React.FC<ContainerProps> = ({ children, style }) => (
  <View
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
  </View>
);
