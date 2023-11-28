import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import React from 'react';

interface IconTextBoxProps {
  Icon: React.ReactNode;
  text: string;
  onPress?: () => void;
}

export const IconTextBox: React.FC<IconTextBoxProps> = ({
  Icon,
  text,
  onPress,
  copilot,
}) => {
  return (
    <TouchableOpacity
      {...copilot}
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.mL4,
        globalStyles.p12,
        globalStyles.gap12,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
        globalStyles.shadowLight,
      ]}
    >
      {Icon}
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.mT4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};
