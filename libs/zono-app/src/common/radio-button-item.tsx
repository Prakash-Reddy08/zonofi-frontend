import React from 'react';
import { Pressable, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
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
