import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedCheckbox } from './checkbox';

interface CheckBoxItemProps {
  text: string;
}
export const CheckBoxItem: React.FC<CheckBoxItemProps> = ({ text }) => {
  const [checked, setChecked] = React.useState<boolean>(false);

  const handleCheckboxPress = () => {
    setChecked((prev) => {
      return !prev;
    });
  };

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
          { color: colors['lightTheme'].grey },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};
