import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { AnimatedCheckbox } from './animated-checkbox';
import _ from 'lodash';
import { colors } from '../styles';
import { AppName } from '../types';
import UltimateConfig from 'react-native-ultimate-config';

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

  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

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
      <AnimatedCheckbox
        checked={checked}
        uncheckedBorderColor={
          disabled
            ? colors['lightTheme'].grey25Opacity
            : isZonoDigital
            ? colors['lightTheme'].textSecondaryGRey
            : colors['lightTheme'].brandiesBlue
        }
      />
    </Pressable>
  );
};
