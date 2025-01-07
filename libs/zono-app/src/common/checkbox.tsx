import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { AnimatedCheckbox } from './animated-checkbox';
import _ from 'lodash';
import { colors } from '../styles';
import Icon from 'react-native-easy-icon';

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
      {/* <AnimatedCheckbox
        checked={checked}
        uncheckedBorderColor={
          disabled
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].white
        }
      /> */}

      <Icon
        type={isSelected ? 'ionicon' : 'feather'}
        name={isSelected ? 'checkbox' : 'square'}
        size={24}
        color={
          isSelected
            ? colors['lightTheme'].black
            : disabled
            ? colors['lightTheme'].grey
            : colors['lightTheme'].brandiesBlue
        }
      />
    </Pressable>
  );
};
