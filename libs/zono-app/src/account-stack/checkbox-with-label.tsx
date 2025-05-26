import { View } from 'react-native';
import { Text, CheckBox } from '../common';
import { colors, globalStyles } from '../styles';
import React from 'react';

interface CheckBoxWithLabelProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  disabled: boolean;
}

export const CheckBoxWithLabel: React.FC<CheckBoxWithLabelProps> = ({
  label,
  isSelected,
  onPress,
  disabled,
}) => {
  return (
    <View
      style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
    >
      <CheckBox isSelected={isSelected} onPress={onPress} disabled={disabled} />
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
