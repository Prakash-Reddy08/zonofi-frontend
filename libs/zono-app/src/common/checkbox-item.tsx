import React, { useState } from 'react';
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
  const [lastPressTime, setLastPressTime] = useState(0);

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

  const handlePress = () => {
    const currentTime = new Date().getTime();
    const timeSinceLastPress = currentTime - lastPressTime;
    if (timeSinceLastPress > 500) {
      // Adjust the timeframe as needed
      setLastPressTime(currentTime);
      handleCheckboxPress();
    }
  };

  return (
    <Pressable
      style={[globalStyles.flexRowAlCenter, globalStyles.mT20]}
      onPress={handlePress}
    >
      <AnimatedCheckbox checked={checked} />

      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mL10,
          {
            color: isSelected
              ? colors['lightTheme'].textPrimary
              : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};
