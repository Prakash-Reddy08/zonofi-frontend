import React from 'react';
import { Pressable, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedCheckbox } from './animated-checkbox';
import _ from 'lodash';

interface CheckBoxItemProps {
  text: string;
  onPress?: (checked: boolean) => void;
  isSelected: boolean;
}
export const CheckBoxItem: React.FC<CheckBoxItemProps> = ({
  text,
  onPress,
  isSelected,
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
      style={[globalStyles.flexRowAlCenter, globalStyles.mT20]}
      onPress={handleCheckboxPress}
    >
      <AnimatedCheckbox checked={checked} />

      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mL10,
          {
            color: isSelected
              ? colors['lightTheme'].textPrimary
              : colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};
