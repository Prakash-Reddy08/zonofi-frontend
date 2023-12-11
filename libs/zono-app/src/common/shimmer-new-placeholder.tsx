import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import propTypes from 'prop-types';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

const DIRECTION = {
  UP: 'up',
  DOWN: 'down',
  RIGHT: 'right',
  LEFT: 'left',
};

const START = {
  VERTICAL: {
    x: 0,
    y: 1,
  },
  HORIZONTAL: {
    x: 0,
    y: 0,
  },
};

const END = {
  VERTICAL: {
    x: 0,
    y: 0,
  },
  HORIZONTAL: {
    x: 1,
    y: 0,
  },
};

const SHIMMER = {
  SHOW: 1,
  HIDE: 0,
};

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

const ViewPlaceholderShimmer = memo(
  ({
    width,
    height,
    locations,
    children,
    show,
    baseColor,
    highlightColor,
    style,
    gradientStyle,
    childrenWrapperStyle,
    totalDuration,
    gradientContainerStyle,
    onAnimationComplete,
    canTriggerAnimationCompletion,
    repeatCount,
    repeatDelay,
    boomerangMode,
    canUseProc,
    direction,
    ...rest
  }) => {
    const shimmerProgress = useSharedValue(0);
    const childOpacity = useSharedValue(!show ? SHIMMER.SHOW : SHIMMER.HIDE);
    const gradientOpacity = useSharedValue(show ? SHIMMER.SHOW : SHIMMER.HIDE);

    const { translateX, translateY, start, end } = getPropsForTheDirection(
      shimmerProgress,
      direction,
      width,
      height
    );

    const animatedStyle = useAnimatedStyle(() => {
      return {
        opacity: childOpacity.value,
        // Add other animated styles here...
      };
    });

    const colorShimmer = [baseColor, highlightColor, baseColor];

    useDerivedValue(() => {
      if (show === SHIMMER.SHOW) {
        if (canUseProc) {
          shimmerProgress.value = withRepeat(
            withSequence(
              withSpring(1, { damping: 2, stiffness: 80 }),
              withDelay(repeatDelay, 1),
              withSpring(0, { damping: 2, stiffness: 80 })
            ),
            repeatCount
          );
        } else {
          shimmerProgress.value = withRepeat(
            withSequence(
              withSpring(1, { damping: 2, stiffness: 80 }),
              withDelay(repeatDelay, 1),
              withSpring(0, { damping: 2, stiffness: 80 })
            ),
            repeatCount
          );
        }
        childOpacity.value = withSpring(0, { damping: 2, stiffness: 80 });
        gradientOpacity.value = withSpring(1, { damping: 2, stiffness: 80 });
      } else {
        childOpacity.value = withSpring(1, { damping: 2, stiffness: 80 });
        gradientOpacity.value = withSpring(0, { damping: 2, stiffness: 80 });
        shimmerProgress.value = withRepeat(
          withSequence(
            withSpring(0, { damping: 2, stiffness: 80 }),
            withDelay(repeatDelay, 1),
            withSpring(1, { damping: 2, stiffness: 80 })
          ),
          repeatCount
        );
      }
    });

    useDerivedValue(() => {
      if (show === SHIMMER.HIDE && canTriggerAnimationCompletion === 1) {
        runOnJS(onAnimationComplete)();
      }
    });

    return (
      <View
        style={[
          {
            height,
            width,
          },
          style,
        ]}
        pointerEvents={'box-none'}
      >
        <View
          style={[
            ViewPlaceholderStyles.gradientContainer,
            StyleSheet.absoluteFill,
            gradientContainerStyle,
          ]}
          pointerEvents={'none'}
        >
          <AnimatedLinearGradient
            colors={colorShimmer}
            style={[
              ViewPlaceholderStyles.flexOne,
              {
                transform: [{ translateY }, { translateX }],
                backgroundColor: baseColor,
                opacity: gradientOpacity.value,
                width,
              },
              gradientStyle,
            ]}
            locations={locations}
            start={start}
            end={end}
          />
        </View>
        <Animated.View
          style={[
            { opacity: childOpacity.value },
            animatedStyle,
            childrenWrapperStyle,
          ]}
          {...rest}
        >
          {children}
        </Animated.View>
      </View>
    );
  }
);

ViewPlaceholderShimmer.propTypes = {
  baseColor: propTypes.string,
  boomerangMode: propTypes.bool,
  canTriggerAnimationCompletion: propTypes.bool,
  canUseProc: propTypes.bool,
  children: propTypes.any,
  childrenWrapperStyle: propTypes.object,
  direction: propTypes.string,
  end: propTypes.object,
  gradientContainerStyle: propTypes.object,
  gradientStyle: propTypes.object,
  height: propTypes.oneOfType([propTypes.number, propTypes.string]).isRequired,
  highlightColor: propTypes.string,
  locations: propTypes.array,
  onAnimationComplete: propTypes.func,
  repeatCount: propTypes.number,
  repeatDelay: propTypes.number,
  show: propTypes.bool,
  start: propTypes.object,
  style: propTypes.object,
  totalDuration: propTypes.number,
  width: propTypes.oneOfType([propTypes.number, propTypes.string]).isRequired,
};

ViewPlaceholderShimmer.defaultProps = {
  baseColor: 'white',
  boomerangMode: false,
  canTriggerAnimationCompletion: true,
  canUseProc: true,
  childrenWrapperStyle: {},
  direction: DIRECTION.RIGHT,
  gradientContainerStyle: {},
  gradientStyle: {},
  height: '100%',
  highlightColor: 'rgba(211,211,211,0.5)',
  locations: [0, 0.5, 1],
  onAnimationComplete: () => {},
  repeatCount: -1,
  repeatDelay: 0,
  show: true,
  style: {},
  totalDuration: 1500,
};

const ViewPlaceholderStyles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  gradientContainer: {
    overflow: 'hidden',
  },
});

export { ViewPlaceholderShimmer };

const getPropsForTheDirection = (shimmerProgress, direction, width, height) => {
  let translateX = 0,
    translateY = 0,
    start,
    end;

  switch (direction) {
    case DIRECTION.RIGHT:
      if (typeof width === 'number') {
        translateX = bInterpolateOverShimmerProgress(shimmerProgress, width);
      } else {
        console.warn('Required width props for horizontal direction');
      }
      start = START.HORIZONTAL;
      end = END.HORIZONTAL;
      break;

    case DIRECTION.LEFT:
      if (typeof width === 'number') {
        // Use * operator for multiplication
        translateX =
          -1 * bInterpolateOverShimmerProgress(shimmerProgress, width);
      } else {
        console.warn('Required width props for horizontal direction');
      }
      start = START.HORIZONTAL;
      end = END.HORIZONTAL;
      break;

    case DIRECTION.UP:
      if (typeof height === 'number') {
        // Use * operator for multiplication
        translateY =
          -1 * bInterpolateOverShimmerProgress(shimmerProgress, height);
      } else {
        console.warn('Required height props for vertical direction');
      }
      start = START.VERTICAL;
      end = END.VERTICAL;
      break;

    case DIRECTION.DOWN:
      if (typeof height === 'number') {
        translateX = bInterpolateOverShimmerProgress(shimmerProgress, height);
      } else {
        console.warn('Required height props for vertical direction');
      }
      start = START.VERTICAL;
      end = END.VERTICAL;
      break;

    default:
      console.warn(
        `Invalid direction ${direction} supplied to ViewPlaceholder must be one of ${Object.keys(
          DIRECTION
        )
          .join(', ')
          .toLowerCase()}`
      );
  }

  return {
    translateX,
    translateY,
    start,
    end,
  };
};

const bInterpolateOverShimmerProgress = (progress, value) => {
  return interpolate(progress, [0, 1], [-value, value]);
};

//  { getPropsForTheDirection };
