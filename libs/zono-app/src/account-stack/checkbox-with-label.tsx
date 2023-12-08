import { Text, View } from 'react-native';
import { CheckBox as AnimatedCheckBox } from '../common';
import { colors, globalStyles } from '../styles';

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
      <AnimatedCheckBox
        disabled={disabled}
        isSelected={isSelected}
        onPress={onPress}
      />
      <Text
        style={[
          globalStyles.poppinMedium16,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};
