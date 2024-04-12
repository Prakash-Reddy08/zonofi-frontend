import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { globalStyles } from '../styles';

interface TagProps {
  backgroundColor: string;
  textColor: string;
  text: string;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  variant?: 'small' | 'default';
  containerStyle?: StyleProp<ViewStyle>;
  font?: StyleProp<TextStyle>;
}

export const Tag: React.FC<TagProps> = ({
  backgroundColor,
  textColor,
  text,
  iconLeft,
  iconRight,
  variant = 'default',
  containerStyle = [],
  font,
}) => {
  return (
    <View
      style={[
        variant === 'small'
          ? [globalStyles.pV1, globalStyles.borderRd4]
          : [globalStyles.pV2, globalStyles.borderRd8],
        globalStyles.pH4,
        globalStyles.flexRowAlCenter,
        { backgroundColor: backgroundColor },
        containerStyle,
      ]}
    >
      {iconLeft}
      <Text
        style={[
          font ||
            (variant === 'small'
              ? [globalStyles.ttHovesMedium10, globalStyles.lineHeight12]
              : [globalStyles.ttHovesMedium14, globalStyles.lineHeight16]),
          {
            color: textColor,
            letterSpacing: 0,
          },
        ]}
      >
        {text}
      </Text>
      {iconRight}
    </View>
  );
};
