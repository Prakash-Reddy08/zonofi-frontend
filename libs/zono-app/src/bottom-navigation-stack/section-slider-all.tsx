import {
  LayoutChangeEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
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
  scrollTo,
} from 'react-native-reanimated';
import React, { Ref, forwardRef } from 'react';
import { getSliderSelectedWidth, Text } from '../common';
import { ACTUAL_WIDTH } from '../constants';

interface SectionSliderAllProps {
  texts: string[];
  sideEffects: (arg: any) => void;
  sharedValue: SharedValue<number>;
  height?: number;
  safeMargins?: number;
  slideTextColor?: string;
  sliderTextColor?: string;
  sliderBackgroundColor?: string;
  slideBackgroundColor?: string;
  selectedTab?: number;
  containerStyle?: StyleProp<ViewStyle>;
  slider: SharedValue<number>;
  paddingHorizontal?: number;
  refProp: any;
}

interface SectionSliderAllRefObject {
  getXCoordinates: () => number[];
}
export const SectionSliderAll = forwardRef(
  (props: SectionSliderAllProps, ref: Ref<SectionSliderAllRefObject>) => {
    const {
      texts,
      sideEffects,
      sharedValue,
      height = 45,
      safeMargins = 16,
      slideTextColor = colors['lightTheme'].grey,
      sliderTextColor = colors['lightTheme'].textPrimary,
      sliderBackgroundColor = colors['lightTheme'].secondary,
      slideBackgroundColor = colors['lightTheme'].brightGrayOpacity70,
      selectedTab,
      containerStyle = [],
      slider,
      paddingHorizontal = 5,
      refProp,
    } = props;

    React.useImperativeHandle(ref, () => ({ getXCoordinates }));

    const getXCoordinates = () => {
      const xCoordinates = textXCoordinates.map((val) => val.x);
      return xCoordinates;
    };

    const measurements = getSliderSelectedWidth(safeMargins, texts.length);
    const pressableRef = React.useRef<View>(null);
    const [currIndex, setcurrIndex] = React.useState(0);
    const [textXCoordinates, setTextXCoordinates] = React.useState(
      texts.map((val) => {
        return { x: 0, width: 12 };
      })
    );

    const clamp = (value: number, lowerBound: number, upperBound: number) => {
      'worklet';
      return Math.min(Math.max(lowerBound, value), upperBound);
    };

    const setTheIndex = (index: number) => {
      if (index !== currIndex) {
        setcurrIndex(index);
        sideEffects(index);
      }
    };

    const calculateTolerance = (divisor: number) => {
      const numButtons = textXCoordinates.length;
      const totalWidth =
        textXCoordinates[numButtons - 1].x - textXCoordinates[0].x;
      const averageGap = totalWidth / (numButtons - 1);

      // Calculate the tolerance as divisor of the average gap
      const tolerance = averageGap / divisor;
      return tolerance;
    };

    const animatedGestureHandler = useAnimatedGestureHandler(
      {
        onStart: (_, ctx) => {
          ctx.x = sharedValue.value;
        },
        onActive: (ev, ctx) => {
          const val = clamp(
            ev.translationX + ctx.x,
            textXCoordinates[0].x,
            textXCoordinates[textXCoordinates.length - 1].x
          );
          sharedValue.value = val;
          for (let i = 0; i < textXCoordinates.length; i++) {
            const x = textXCoordinates[i].x;
            if (val >= x - 20 && val <= x + 20) {
              runOnJS(setTheIndex)(i);
            }
          }
        },
        onEnd: (ev, ctx) => {
          for (let i = 0; i < textXCoordinates.length; i++) {
            const x = textXCoordinates[i].x;
            const val = clamp(
              ev.translationX + ctx.x,
              textXCoordinates[0].x,
              textXCoordinates[textXCoordinates.length - 1].x
            );
            if (val >= x - 20 && val <= x + 20) {
              sharedValue.value = withSpring(x);
              runOnJS(setTheIndex)(i);
            }
          }
        },
      },
      [textXCoordinates, sharedValue.value]
    );

    const onLayout = (event: LayoutChangeEvent, index: number) => {
      if (event.nativeEvent.layout.x !== textXCoordinates[index].x) {
        const temp = textXCoordinates;
        if (index === 0) {
          temp[0] = {
            x: 0,
            width: event.nativeEvent.layout.width + textXCoordinates[0].width,
          };
        } else {
          temp[index] = {
            x: event.nativeEvent.layout.x,
            width:
              event.nativeEvent.layout.width + textXCoordinates[index].width,
          };
        }
        setTextXCoordinates([...temp]);
      }
    };

    const animatedStyle = {
      //@ts-ignore
      swipe: useAnimatedStyle(() => {
        return {
          transform: [{ translateX: sharedValue.value }],
        };
      }),
    };

    const sliderWidth = useAnimatedStyle(() => {
      const xCoordinates = textXCoordinates.map((val) => val.x);
      const textWidthMeasurements = textXCoordinates.map((val) => val.width);
      return {
        width: interpolate(
          sharedValue.value,
          xCoordinates,
          textWidthMeasurements,
          Extrapolate.CLAMP
        ),
      };
    }, [textXCoordinates]);

    const sliderWidthAndXCoordinateOnScroll = useAnimatedStyle(() => {
      const sliders = [0, ACTUAL_WIDTH, ACTUAL_WIDTH * 2];
      const xCoordinates = textXCoordinates.map((val) => val.x);

      const textWidthMeasurements = textXCoordinates.map((val) => val.width);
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
    }, [slider.value, textXCoordinates]);

    const opacity = useAnimatedStyle(() => {
      const xCoordinates = textXCoordinates.map((val) => val.x);
      const textWidthMeasurements = textXCoordinates.map((val) => val.width);
      return {
        opacity: interpolate(
          sharedValue.value,
          xCoordinates,
          textWidthMeasurements,
          Extrapolate.CLAMP
        ),
      };
    }, [textXCoordinates]);

    const animateTheSliderToDestinationTab = (index: number) => {
      const xCoordinate = textXCoordinates[index].x;
      sharedValue.value = withSpring(xCoordinate, null, (finished) => {
        if (finished) {
          runOnJS(sideEffects)(index);
        }
      });
      const sliders = [0, ACTUAL_WIDTH, ACTUAL_WIDTH * 2];
      scrollTo(refProp, sliders[index], 0, true);
      setcurrIndex(index);
    };

    return (
      <View
        style={[
          globalStyles.borderR42,
          globalStyles.flexRowAlCenterJcSpaceAr,
          globalStyles.mT10,
          containerStyle,
          {
            backgroundColor: slideBackgroundColor,
            height: height,
            width: measurements.width,
          },
        ]}
      >
        {texts.map((val, index) => (
          <Pressable
            ref={pressableRef}
            key={Math.random() * index}
            onLayout={(event) => {
              onLayout(event, index);
            }}
            onPress={() => {
              animateTheSliderToDestinationTab(index);
            }}
          >
            <Text
              style={[
                { color: slideTextColor },
                globalStyles.ttHovesDemiBold14,
              ]}
            >
              {val}
            </Text>
          </Pressable>
        ))}
        <PanGestureHandler onGestureEvent={animatedGestureHandler}>
          <Animated.View
            style={[
              animatedStyle.swipe,
              sliderWidth,
              sliderWidthAndXCoordinateOnScroll,
              {
                paddingHorizontal: paddingHorizontal,

                height: height,
                backgroundColor: sliderBackgroundColor,
              },
              styles.slider,

              globalStyles.borderR42,
            ]}
          >
            <Animated.Text
              allowFontScaling={false}
              style={[
                opacity,
                {
                  color: sliderTextColor,
                },
                globalStyles.pT5,
                globalStyles.alignSelfCenter,
                globalStyles.ttHovesDemiBold14,
              ]}
            >
              {texts[currIndex]}
            </Animated.Text>
          </Animated.View>
        </PanGestureHandler>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  slider: { position: 'absolute', left: 0 },
});
