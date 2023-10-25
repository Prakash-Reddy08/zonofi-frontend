import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { AnimatedCheckbox } from './animated-checkbox';
import _ from 'lodash';
import { colors } from '../styles';

interface CheckBoxProps {
  onPress?: (checked: boolean) => void;
  isSelected: boolean;
  checkBoxStyle?: StyleProp<ViewStyle>;
  disabled: boolean;
}
export const CheckBox: React.FC<CheckBoxProps> = ({
  onPress,
  isSelected,
  checkBoxStyle = [],
  disabled = false,
}) => {
  const [checked, setChecked] = React.useState<boolean>(false);

  const handleCheckboxPress = () => {
    setChecked((prev) => {
      return !prev;
    });

    if (!_.isUndefined(onPress)) {
      onPress(checked);
    }
  };

  React.useEffect(() => {
    setChecked(isSelected);
  }, [isSelected]);

  return (
    <Pressable
      style={[checkBoxStyle]}
      onPress={handleCheckboxPress}
      disabled={disabled}
    >
      {!disabled && (
        <AnimatedCheckbox
          checked={checked}
          uncheckedBorderColor={
            disabled
              ? colors['lightTheme'].grey25Opacity
              : colors['lightTheme'].brandiesBlue
          }
        />
      )}
    </Pressable>
  );
};
