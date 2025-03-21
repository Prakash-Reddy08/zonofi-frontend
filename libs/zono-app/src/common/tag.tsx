import React from 'react';
import { View, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { globalStyles } from '../styles';
import { Text } from './text';

interface TagProps {
  backgroundColor: string;
  textColor: string;
  text: string;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
  variant?: 'small' | 'default';
  containerStyle?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<ViewStyle>;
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
  iconStyle = [],
  font,
}) => {
  return (
    <View
      style={[
        variant === 'small' ? [globalStyles.pV1] : [globalStyles.pV2],
        globalStyles.pH4,
        globalStyles.flexRowAlCenter,
        globalStyles.borderRd4,
        { backgroundColor: backgroundColor },
        containerStyle,
      ]}
    >
      <View style={[globalStyles.pT2, iconStyle]}>{iconLeft}</View>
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
      <View style={[globalStyles.pT2]}>{iconRight}</View>
    </View>
  );
};
