import { Text, View } from 'react-native';
import { CheckBox } from '../common';
import { colors, globalStyles } from '../styles';

interface CheckBoxWithLabel {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

export const CheckBoxWithLabel: React.FC<CheckBoxWithLabel> = ({
  label,
  isSelected,
  onPress,
}) => {
  return (
    <View
      style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.gap12]}
    >
      <CheckBox disabled={true} isSelected={isSelected} onPress={onPress} />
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
