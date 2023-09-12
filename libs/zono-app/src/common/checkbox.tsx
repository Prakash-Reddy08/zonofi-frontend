import React from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedCheckbox } from './animated-checkbox';
import _ from 'lodash';

interface CheckBoxProps {
  onPress?: (checked: boolean) => void;
  isSelected: boolean;
  checkBoxStyle?: StyleProp<ViewStyle>;
}
export const CheckBox: React.FC<CheckBoxProps> = ({
  onPress,
  isSelected,
  checkBoxStyle = [],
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
    <Pressable style={[checkBoxStyle]} onPress={handleCheckboxPress}>
      <AnimatedCheckbox checked={checked} />
    </Pressable>
  );
};
