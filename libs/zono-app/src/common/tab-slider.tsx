import { StyleProp, StyleSheet, TextStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  runOnJS,
  useAnimatedGestureHandler,
  withSpring,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
  useAnimatedReaction,
} from 'react-native-reanimated';
import React, { Ref, forwardRef } from 'react';

interface TabSliderProps {
  texts: string[];
  xCoordinatesAndWidths: { x: number; width: number }[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  sharedValue: SharedValue<number>;
  height?: number;
  sliderTextColor?: string;
  sliderBackgroundColor?: string;
  slider: SharedValue<number>;
  onTabSlideEvent?: (index: number) => void;
  textStyle?: StyleProp<TextStyle>;
}

interface TabSliderRefObject {
  getXCoordinates: () => number[];
}
export const TabSlider = forwardRef(
  (props: TabSliderProps, ref: Ref<TabSliderRefObject>) => {
    const {
      texts,
      xCoordinatesAndWidths,
      currentIndex,
      setCurrentIndex,
      sharedValue,
      height = 45,
      sliderTextColor = colors['lightTheme'].textPrimary,
      sliderBackgroundColor = colors['lightTheme'].secondary,
      textStyle = globalStyles.ttHovesDemiBold12,
      slider,
      onTabSlideEvent,
    } = props;

    React.useImperativeHandle(ref, () => ({ getXCoordinates }));

    const getXCoordinates = () => {
      const xCoordinates = xCoordinatesAndWidths.map((val) => val.x);
      return xCoordinates;
    };

    const clamp = (value: number, lowerBound: number, upperBound: number) => {
      'worklet';
      return Math.min(Math.max(lowerBound, value), upperBound);
    };

    const onSliderPositionChange = (index: number) => {
      if (index !== currentIndex) {
        setCurrentIndex(index);
        onTabSlideEvent(index);
      }
    };

    const animatedGestureHandler = useAnimatedGestureHandler(
      {
        onStart: (_, ctx: { x: number }) => {
          ctx.x = sharedValue.value;
        },

        onActive: (ev, ctx) => {
          const val = clamp(
            ev.translationX + ctx.x,
            xCoordinatesAndWidths[0].x,
            xCoordinatesAndWidths[xCoordinatesAndWidths.length - 1].x
          );

          sharedValue.value = val;
          for (let i = 0; i < xCoordinatesAndWidths.length; i++) {
            const x = xCoordinatesAndWidths[i].x;

            if (val >= x - 20 && val <= x + 20) {
              runOnJS(onSliderPositionChange)(i);
            }
          }
        },
        onEnd: (ev, ctx) => {
          const val = clamp(
            ev.translationX + ctx.x,
            xCoordinatesAndWidths[0].x,
            xCoordinatesAndWidths[xCoordinatesAndWidths.length - 1].x
          );

          for (let i = 0; i < xCoordinatesAndWidths.length; i++) {
            const x = xCoordinatesAndWidths[i].x;

            if (val >= x - 40 && val <= x + 40) {
              sharedValue.value = withSpring(x);
              runOnJS(onSliderPositionChange)(i);
            }
          }
        },
      },
      [xCoordinatesAndWidths, sharedValue.value, currentIndex]
    );

    useAnimatedReaction(
      () => {
        return slider.value;
      },
      (data) => {
        if (data === currentIndex) {
          sharedValue.value = xCoordinatesAndWidths[currentIndex].x;
        }
      },
      [slider.value]
    );

    const swiper = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: sharedValue.value }],
      };
    });

    const sliderWidth = useAnimatedStyle(() => {
      const xCoordinates = xCoordinatesAndWidths.map((val) => val.x);
      const textWidthMeasurements = xCoordinatesAndWidths.map(
        (val, index) => val.width
      );
      return {
        width: interpolate(
          sharedValue.value,
          xCoordinates,
          textWidthMeasurements,
          Extrapolate.CLAMP
        ),
      };
    }, [xCoordinatesAndWidths]);

    const sliderWidthAndXCoordinateOnScroll = useAnimatedStyle(() => {
      const sliders = texts.map((val, index) => index);
      const xCoordinates = xCoordinatesAndWidths.map((val) => val.x);

      const textWidthMeasurements = xCoordinatesAndWidths.map(
        (val, index) => val.width
      );

      return {
        transform: [
          {
            translateX: interpolate(
              slider.value,
              sliders,
              xCoordinates,
              Extrapolate.CLAMP
            ),
          },
        ],
        width: interpolate(
          slider.value,
          sliders,
          textWidthMeasurements,
          Extrapolate.CLAMP
        ),
      };
    }, [slider.value, xCoordinatesAndWidths]);

    return (
      <PanGestureHandler onGestureEvent={animatedGestureHandler}>
        <Animated.View
          style={[
            swiper,
            sliderWidth,
            sliderWidthAndXCoordinateOnScroll,
            {
              height: height,
              backgroundColor: sliderBackgroundColor,
            },
            styles.slider,
            globalStyles.borderRd6,
            globalStyles.shadowGrey90Effect,
          ]}
        >
          <Animated.Text
            allowFontScaling={false}
            style={[
              {
                color: sliderTextColor,
              },
              globalStyles.pT6,
              globalStyles.alignSelfCenter,
              textStyle,
              { overflow: 'hidden' },
            ]}
          >
            {texts[currentIndex]}
          </Animated.Text>
        </Animated.View>
      </PanGestureHandler>
    );
  }
);

const styles = StyleSheet.create({
  slider: { position: 'absolute', left: 0 },
});
