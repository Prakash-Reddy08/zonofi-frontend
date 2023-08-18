import { memo } from 'react';
import Animated, {
  Easing,
  createAnimatedPropAdapter,
  interpolateColor,
  processColor,
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import { Path } from 'react-native-svg';
import { globalStyles } from '../styles';

interface AnimatedRadioButtonProps {
  checked: boolean;
  checkedBorderColor: string;
  uncheckedBorderColor: string;
  checkedBackgroundColor: string;
  uncheckedBackgroundColor: string;
}

export const AnimatedRadioButton: React.FC<AnimatedRadioButtonProps> = memo(
  ({
    checked,
    checkedBackgroundColor,
    checkedBorderColor,
    uncheckedBackgroundColor,
    uncheckedBorderColor,
  }) => {
    const progress = useDerivedValue(() => {
      return withTiming(checked ? 1 : 0, {
        duration: 200,
        easing: Easing.linear,
      });
    });

    const animatedStyles = {
      outer: useAnimatedStyle(() => {
        const borderColor = interpolateColor(
          progress.value,
          [0, 1],
          [uncheckedBorderColor, checkedBorderColor]
        );
        return { borderColor: borderColor };
      }),
      inner: useAnimatedStyle(() => {
        const backgroundColor = interpolateColor(
          progress.value,
          [0, 1],
          [uncheckedBackgroundColor, checkedBackgroundColor]
        );
        return { backgroundColor: backgroundColor };
      }),
    };

    return (
      <Animated.View
        style={[
          {
            height: 22,
            width: 22,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
            borderStyle: 'solid',
            borderWidth: 3,
          },
          animatedStyles.outer,
        ]}
      >
        <Animated.View
          style={[
            {
              height: 12,
              width: 12,
              borderRadius: 6,
            },
            animatedStyles.inner,
          ]}
        />
      </Animated.View>
    );
  }
);
