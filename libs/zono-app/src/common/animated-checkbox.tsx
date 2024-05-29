import { memo } from 'react';
import { Easing, useDerivedValue, withTiming } from 'react-native-reanimated';
import { Svg } from 'react-native-svg';
import { AnimatedCheckboxColor } from './animated-checkbox-color';
import { AnimatedCheckmark } from './animated-checkmark';
import { colors } from '../styles';
import { View } from 'react-native';

interface AnimatedCheckboxProps {
  checked: boolean;
  checkMarkColor?: string;
  checkedBorderColor?: string;
  uncheckedBorderColor?: string;
  checkedBackgroundColor?: string;
  uncheckedBackgroundColor?: string;
  height?: number;
  width?: number;
}
export const AnimatedCheckbox: React.FC<AnimatedCheckboxProps> = memo(
  ({
    checked,
    checkMarkColor = colors['lightTheme'].secondary,
    checkedBackgroundColor = colors['lightTheme'].black,
    checkedBorderColor = colors['lightTheme'].black,
    height = 22,
    uncheckedBackgroundColor = colors['lightTheme'].secondary,
    uncheckedBorderColor = colors['lightTheme'].grey25Opacity,
    width = 22,
  }) => {
    const progress = useDerivedValue(() => {
      return withTiming(checked ? 1 : 0, {
        duration: 200,
        easing: Easing.linear,
      });
    });

    return (
      <View
        style={[
          {
            width: 23,
            height: 23,
            borderColor: uncheckedBorderColor,
            borderWidth: 1,
            borderRadius: 5,
            backgroundColor: checked ? '#000' : '#fff',
            overflow: 'hidden',
          },
        ]}
      >
        <Svg width={width} height={height} viewBox="2 2 49 49" fill="none">
          <AnimatedCheckboxColor
            progress={progress}
            checkedBackgroundColor={checkedBackgroundColor}
            checkedBorderColor={checkedBorderColor}
            uncheckedBackgroundColor={uncheckedBackgroundColor}
            uncheckedBorderColor={uncheckedBorderColor}
          />
          <AnimatedCheckmark
            progress={progress}
            checkMarkColor={checkMarkColor}
          />
        </Svg>
      </View>
    );
  }
);
