import { Pressable, View } from 'react-native';
import { Text, AnimatedCheckbox } from '../common';
import { colors, globalStyles } from '../styles';
import React from 'react';

interface CheckBoxWithLabel {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  disabled: boolean;
}

export const CheckBoxWithLabel: React.FC<CheckBoxWithLabel> = ({
  label,
  isSelected,
  onPress,
  disabled,
}) => {
  return (
    <View
      style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
    >
      <Pressable onPress={onPress} disabled={disabled}>
        <AnimatedCheckbox checked={isSelected} />
      </Pressable>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};
