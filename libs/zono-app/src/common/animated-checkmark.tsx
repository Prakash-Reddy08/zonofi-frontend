import React, { memo } from 'react';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import { Path } from 'react-native-svg';

interface AnimatedCheckmarkProps {
  progress: Readonly<Animated.SharedValue<0 | 1>>;
  checkMarkColor?: string;
}
export const AnimatedCheckmark: React.FC<AnimatedCheckmarkProps> = memo(
  ({ progress, checkMarkColor }) => {
    const AnimatedPath = Animated.createAnimatedComponent(Path);
    const pathRef = React.useRef<typeof AnimatedPath>(null);
    const [length, setLength] = React.useState(0);
    const animatedProps = useAnimatedProps(() => {
      const opacity = progress.value;
      const strokeDashoffset = length - length * progress.value;
      return { opacity, strokeDashoffset };
    });
    return (
      <AnimatedPath
        //@ts-ignore
        ref={pathRef}
        animatedProps={animatedProps}
        //@ts-ignore
        onLayout={() => setLength(pathRef.current!.getTotalLength())}
        d="M12 24.4068L20.6667 32.9999L36.5 17.1667"
        stroke={checkMarkColor}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={length}
      />
    );
  }
);
