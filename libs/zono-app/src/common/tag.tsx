import React from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../styles';

interface TagProps {
  backgroundColor: string;
  textColor: string;
  text: string;
  iconLeft?: JSX.Element;
  iconRight?: JSX.Element;
}

export const Tag: React.FC<TagProps> = ({
  backgroundColor,
  textColor,
  text,
  iconLeft,
  iconRight,
}) => {
  return (
    <View
      style={[
        globalStyles.p4,
        globalStyles.borderRd8,
        globalStyles.flexRowAlCenter,
        { backgroundColor: backgroundColor },
      ]}
    >
      {iconLeft}
      <Text
        style={[
          globalStyles.poppinMedium14,
          {
            color: textColor,
          },
        ]}
      >
        {text}
      </Text>
      {iconRight}
    </View>
  );
};
