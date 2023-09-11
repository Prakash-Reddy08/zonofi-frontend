import React from 'react';
import { View, Text, StyleProp, ViewStyle } from 'react-native';
import { globalStyles } from '../styles';

interface TagProps {
  backgroundColor: string;
  textColor: string;
  text: string;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  variant?: 'small' | 'default';
  containerStyle?: StyleProp<ViewStyle>;
}

export const Tag: React.FC<TagProps> = ({
  backgroundColor,
  textColor,
  text,
  iconLeft,
  iconRight,
  variant = 'default',
  containerStyle = [],
}) => {
  return (
    <View
      style={[
        globalStyles.p4,
        globalStyles.borderRd8,
        globalStyles.flexRowAlCenter,
        { backgroundColor: backgroundColor },
        containerStyle,
      ]}
    >
      {iconLeft && iconLeft}
      <Text
        style={[
          variant === 'small'
            ? globalStyles.poppinMedium10
            : globalStyles.poppinMedium14,
          {
            color: textColor,
          },
        ]}
      >
        {text}
      </Text>
      {iconRight && iconRight}
    </View>
  );
};
