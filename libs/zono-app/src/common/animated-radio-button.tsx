import { memo } from 'react';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';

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
            height: 18,
            width: 18,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
          },
          animatedStyles.outer,
        ]}
      >
        <Animated.View
          style={[
            {
              height: 11,
              width: 11,
              borderRadius: 6,
            },
            animatedStyles.inner,
          ]}
        />
      </Animated.View>
    );
  }
);
