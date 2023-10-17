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
        ...(variant === 'small'
          ? [globalStyles.pV1, globalStyles.borderRd4]
          : [globalStyles.pV2, globalStyles.borderRd8]),
        globalStyles.pH4,
        globalStyles.flexRowAlCenter,
        { backgroundColor: backgroundColor },
        containerStyle,
      ]}
    >
      {iconLeft && iconLeft}
      <Text
        style={[ font ? font : 
          variant === 'small'
            ? globalStyles.poppinMedium10
            : globalStyles.poppinMedium14,
          {
            color: textColor,
            letterSpacing: 0,
          },
        ]}
      >
        {text}
      </Text>
      {iconRight && iconRight}
    </View>
  );
};
