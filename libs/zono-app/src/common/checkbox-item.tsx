import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Text } from './text';

interface CheckBoxItemProps {
  text: string;
  onPress?: (checked: boolean) => void;
  isSelected: boolean;
  icon?: (value: string) => JSX.Element;
}
export const CheckBoxItem: React.FC<CheckBoxItemProps> = ({
  text,
  onPress,
  isSelected,
  icon,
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
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.mV8,
        globalStyles.gap4,
      ]}
      onPress={handlePress}
    >
      <Icon
        type="material-community"
        name={checked ? 'checkbox-marked' : 'checkbox-blank-outline'}
        color={
          checked
            ? colors['lightTheme'].black
            : colors['lightTheme'].grey75Opacity
        }
        size={22}
      />
      {icon?.(text)}
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.flexWrap,
          globalStyles.flexShrink1,
          {
            color: isSelected
              ? colors['lightTheme'].textPrimary
              : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {text}
      </Text>
    </Pressable>
  );
};
