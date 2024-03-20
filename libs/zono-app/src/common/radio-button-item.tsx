import React, { useState } from 'react';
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
  const [lastPressTime, setLastPressTime] = useState(0);

  const handleCheckboxPress = () => {
    onPress();
  };

  React.useEffect(() => {
    setChecked(isSelected);
  }, [isSelected]);

  const handlePress = () => {
    const currentTime = new Date().getTime();
    const timeSinceLastPress = currentTime - lastPressTime;
    if (timeSinceLastPress > 500) {
      // Adjust the timeframe as needed
      handleCheckboxPress();
      setLastPressTime(currentTime);
    }
  };

  return (
    <Pressable
      style={[globalStyles.flexRowAlCenter, globalStyles.mT20]}
      onPress={handlePress}
    >
      <AnimatedRadioButton
        checked={checked}
        checkedBackgroundColor={colors['lightTheme'].primary}
        checkedBorderColor={colors['lightTheme'].primary}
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
