import { memo } from 'react';
import Animated, {
  createAnimatedPropAdapter,
  interpolateColor,
  processColor,
  useAnimatedProps,
} from 'react-native-reanimated';
import { Path } from 'react-native-svg';

interface AnimatedCheckboxColorProps {
  progress: Readonly<Animated.SharedValue<0 | 1>>;
  checkedBorderColor: string;
  uncheckedBorderColor: string;
  checkedBackgroundColor: string;
  uncheckedBackgroundColor: string;
}

export const AnimatedCheckboxColor: React.FC<AnimatedCheckboxColorProps> = memo(
  ({
    progress,
    checkedBackgroundColor,
    checkedBorderColor,
    uncheckedBackgroundColor,
    uncheckedBorderColor,
  }) => {
    const AnimationColor = Animated.createAnimatedComponent(Path);
    const adapter = createAnimatedPropAdapter(
      (props) => {
        if (Object.keys(props).includes('fill')) {
          props.fill = { type: 0, payload: processColor(props.fill as string) };
        }
        if (Object.keys(props).includes('stroke')) {
          props.stroke = {
            type: 0,
            payload: processColor(props.stroke as string),
          };
        }
      },
      ['fill', 'stroke']
    );
    // const animation = useAnimatedProps(() => {
    //   const fill = interpolateColor(
    //     progress.value,
    //     [0, 1],
    //     [uncheckedBackgroundColor, checkedBackgroundColor]
    //   );
    //   const stroke = interpolateColor(
    //     progress.value,
    //     [0, 1],
    //     [uncheckedBorderColor, checkedBorderColor]
    //   );
    //   return { fill, stroke };
    // });

    const animation = useAnimatedProps(
      () => ({
        fill: interpolateColor(
          progress.value,
          [0, 1],
          [uncheckedBackgroundColor, checkedBackgroundColor]
        ),
        stroke: interpolateColor(
          progress.value,
          [0, 1],
          [uncheckedBorderColor, checkedBorderColor]
        ),
      }),
      [],
      adapter
    );

    return (
      <AnimationColor
        animatedProps={animation}
        d="M2 16C2 8.26801 8.26801 2 16 2H33C40.732 2 47 8.26801 47 16V33C47 40.732 40.732 47 33 47H16C8.26801 47 2 40.732 2 33V16Z"
        strokeWidth="4"
      />
    );
  }
);
