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
    uncheckedBackgroundColor = colors['lightTheme'].white,
    uncheckedBorderColor = colors['lightTheme'].white,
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
            width: 22,
            height: 22,
            borderColor: checked
              ? colors['lightTheme'].black
              : colors['lightTheme'].grey25Opacity,
            borderWidth: 2,
            borderRadius: 5,
            backgroundColor: checked ? '#000' : '#fff',
            overflow: 'hidden',
          },
        ]}
      >
        <Svg width={width} height={height} viewBox="2 2 51 51">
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
