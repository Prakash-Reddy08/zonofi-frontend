import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedCheckbox } from './animated-checkbox';
import { AnimatedRadioButton } from './animated-radio-button';

interface RadioButtonItemProps {
  text: string;
  onPress: () => void;
  isSelected: boolean;
}
export const RadioButtonItem: React.FC<RadioButtonItemProps> = ({
  text,
  onPress,
  isSelected,
}) => {
  const [checked, setChecked] = React.useState<boolean>(false);

  const handleCheckboxPress = () => {
    setChecked((prev) => {
      return !prev;
    });
    onPress();
  };

  React.useEffect(() => {
    setChecked(isSelected);
  }, [isSelected]);

  return (
    <Pressable
      style={[globalStyles.flexRowAlCenter, globalStyles.mT20]}
      onPress={handleCheckboxPress}
    >
      <AnimatedRadioButton
        checked={checked}
        checkedBackgroundColor={colors['lightTheme'].crayolaBlue}
        checkedBorderColor={colors['lightTheme'].crayolaBlue}
        uncheckedBackgroundColor={colors['lightTheme'].white}
        uncheckedBorderColor={colors['lightTheme'].grey}
      />

      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mL10,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};
