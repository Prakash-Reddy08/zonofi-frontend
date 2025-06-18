import React from 'react';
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
import { Path, Svg } from 'react-native-svg';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import { ACTUAL_HEIGHT } from '../constants';
import { Text } from '../common';

interface SvgStepperElementProps {
  stepped: boolean;
  d: string;
  disabledColor?: string;
  enabledColor: string;
  disabledBackgroundColor?: string;
  enabledBackgroundColor: string;
  height?: number;
  width?: number;
  containerHeigthPercentage?: number;
  showBar?: boolean;
  marginHorizontal?: number;
  numberOfElements: number;
  title: string;
  sub: string;
}
export const SvgStepperElement: React.FC<SvgStepperElementProps> = ({
  stepped,
  d,
  disabledColor = colors['lightTheme'].grey,
  disabledBackgroundColor = colors['lightTheme'].antiFlashWhite,
  enabledBackgroundColor,
  enabledColor,
  height = 24,
  width = 24,
  containerHeigthPercentage = 0.8,
  showBar = true,
  marginHorizontal = 26,
  numberOfElements,
  title,
  sub,
}) => {
  const AnimatedPath = Animated.createAnimatedComponent(Path);
  const pathRef = React.useRef<typeof AnimatedPath>(null);
  const [length, setLength] = React.useState(0);
  const HEIGHT =
    (ACTUAL_HEIGHT * containerHeigthPercentage) / numberOfElements -
    height -
    marginHorizontal / numberOfElements;
  const progress = useDerivedValue(() => {
    return withTiming(stepped ? 1 : 0, {
      duration: 1000,
      easing: Easing.linear,
    });
  });
  const animatedStyle = {
    view: useAnimatedStyle(() => {
      const backgroundColor = interpolateColor(
        progress.value,
        [0, 1],
        [disabledBackgroundColor, enabledBackgroundColor]
      );
      return {
        backgroundColor: backgroundColor,
      };
    }),
    bar: useAnimatedStyle(() => {
      const height = HEIGHT * progress.value;
      return {
        height: height,
      };
    }),
  };
  const adapter = createAnimatedPropAdapter(
    (props) => {
      if (Object.keys(props).includes('fill')) {
        props.fill = { type: 0, payload: processColor(props.fill as string) };
      }
    },
    ['fill']
  );
  const animatedProps = useAnimatedProps(
    () => ({
      fill: interpolateColor(
        progress.value,
        [0, 1],
        [disabledColor, enabledColor]
      ),
      strokeDashoffset: length - length * progress.value,
    }),
    [],
    adapter
  );
  return (
    <View style={[globalStyles.flexColumnAlCenter]}>
      <View style={[globalStyles.flexRowAlFlexStart]}>
        <View style={[globalStyles.flexColumnAlCenter]}>
          <Animated.View
            style={[
              globalStyles.borderRd8,
              globalStyles.p4,
              animatedStyle.view,
            ]}
          >
            <Svg
              width={width}
              height={height}
              viewBox={[0, 0, width, height].join(' ')}
              transform={[{ translateX: -2 }, { translateY: 0.5 }]}
            >
              <AnimatedPath
                animatedProps={animatedProps}
                //@ts-ignore
                ref={pathRef}
                //@ts-ignore
                onLayout={() => setLength(pathRef.current!.getTotalLength())}
                d={d}
                strokeDasharray={length}
              />
            </Svg>
          </Animated.View>
          {showBar && (
            <View
              style={[
                {
                  width: 2,
                  height: HEIGHT,
                  backgroundColor: colors['lightTheme'].antiFlashWhite,
                },
              ]}
            >
              <Animated.View
                style={[
                  { width: 2, backgroundColor: enabledBackgroundColor },
                  animatedStyle.bar,
                ]}
              />
            </View>
          )}
        </View>

        <View style={[globalStyles.pL16]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              globalStyles.mT2,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {sub}
          </Text>
        </View>
      </View>
    </View>
  );
};
