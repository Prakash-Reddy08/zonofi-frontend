import React, { useState } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedRadioButton } from './animated-radio-button';
import { Text } from './text';

interface RadioButtonItemProps {
  text: string;
  onPress: () => void;
  isSelected: boolean;
  containerStyles?: StyleProp<ViewStyle>;
}
export const RadioButtonItem: React.FC<RadioButtonItemProps> = ({
  text,
  onPress,
  isSelected,
  containerStyles,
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
      style={[globalStyles.flexRowAlCenter, globalStyles.mT16, containerStyles]}
      onPress={handlePress}
    >
      <AnimatedRadioButton
        checked={checked}
        checkedBackgroundColor={colors['lightTheme'].black}
        checkedBorderColor={colors['lightTheme'].black}
        uncheckedBackgroundColor={colors['lightTheme'].white}
        uncheckedBorderColor={colors['lightTheme'].textPrimaryGrey}
      />

      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mL10,
          globalStyles.flexWrap,
          globalStyles.flexShrink1,
          {
            color: isSelected
              ? colors['lightTheme'].textPrimary
              : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
        ellipsizeMode="tail"
      >
        {text}
      </Text>
    </Pressable>
  );
};
