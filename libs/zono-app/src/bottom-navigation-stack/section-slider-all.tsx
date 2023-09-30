import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  PanGestureHandler,
  TapGestureHandler,
} from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  runOnJS,
  useAnimatedGestureHandler,
  withSpring,
  useAnimatedStyle,
  FadeIn,
  Easing,
  FadeOut,
  withTiming,
  interpolate,
  Extrapolation,
  useSharedValue,
  useDerivedValue,
  useAnimatedReaction,
  withSequence,
  useFrameCallback,
  SlideInLeft,
  SlideOutLeft,
  SlideOutRight,
  RollInLeft,
  RollOutRight,
  diffClamp,
} from 'react-native-reanimated';
import React from 'react';
import { getSliderSelectedWidth } from '../common';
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
}

export const SectionSliderAll: React.FC<SectionSliderAllProps> = ({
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
}) => {
  const measurements = getSliderSelectedWidth(safeMargins, texts.length);
  const pressableRef = React.useRef<View>(null);
  const [text, setText] = React.useState(texts[0]);
  const [currIndex, setcurrIndex] = React.useState(0);
  const widthOfButton = useSharedValue(0);
  const [textXCoordinates, setTextXCoordinates] = React.useState(
    texts.map((val) => {
      return { x: 0, width: 0 };
    })
  );
  const [inBetween, setinBetween] = React.useState(false);

  const clamp = (value: number, lowerBound: number, upperBound: number) => {
    'worklet';
    return Math.min(Math.max(lowerBound, value), upperBound);
  };

  const setTheIndex = (index: number) => {
    setcurrIndex(index);
    sideEffects(index);
    if (inBetween === true) {
      setinBetween(false);
    }
  };

  const updateInBetween = () => {
    if (inBetween === false) {
      setinBetween(true);
    }
  };

  const animatedGestureHandler = useAnimatedGestureHandler(
    {
      onActive: (ev) => {
        const val = clamp(
          ev.translationX,
          textXCoordinates[0].x,
          textXCoordinates[textXCoordinates.length - 1].x
        );

        sharedValue.value = val;

        // Calculate the average gap between buttons
        const numButtons = textXCoordinates.length;
        const totalWidth =
          textXCoordinates[numButtons - 1].x - textXCoordinates[0].x;
        const averageGap = totalWidth / (numButtons - 1);

        // Calculate the tolerance as half of the average gap
        const tolerance = averageGap / 2;

        for (let i = 0; i < textXCoordinates.length; i++) {
          const x = textXCoordinates[i].x;
          if (
            ev.translationX >= x - tolerance &&
            ev.translationX <= x + tolerance
          ) {
            console.log('Index:', i);
            runOnJS(setTheIndex)(i);
          } else {
            console.log('in between');
            runOnJS(updateInBetween)();
          }
        }
      },
      onEnd: (ev) => {
        // Calculate the tolerance as before (if needed)
        const numButtons = textXCoordinates.length;
        const totalWidth =
          textXCoordinates[numButtons - 1].x - textXCoordinates[0].x;
        const averageGap = totalWidth / (numButtons - 1);
        const tolerance = averageGap / 2;

        for (let i = 0; i < textXCoordinates.length; i++) {
          const x = textXCoordinates[i].x;
          if (
            ev.translationX >= x - tolerance &&
            ev.translationX <= x + tolerance
          ) {
            sharedValue.value = withSpring(x);
            runOnJS(setTheIndex)(i);
          }
        }
      },
    },
    [textXCoordinates, inBetween]
  );

  const animatedStyle = {
    //@ts-ignore
    swipe: useAnimatedStyle(() => {
      return {
        transform: [{ translateX: sharedValue.value }],
      };
    }),
  };

  const generateInBetweenValuesWithOriginal = (
    arr: number[],
    desiredLength: number
  ): number[] => {
    if (arr.length >= desiredLength) {
      // If the array already has the desired length or more, return it as is
      return arr.slice(0, desiredLength);
    }

    const inBetweenValues = [];
    const numInBetween = desiredLength - arr.length + 1;
    const step = (arr[arr.length - 1] - arr[0]) / (numInBetween - 1);

    for (let i = 0; i < arr.length - 1; i++) {
      inBetweenValues.push(arr[i]);
      const segmentStep = (arr[i + 1] - arr[i]) / numInBetween;
      for (let j = 1; j < numInBetween; j++) {
        const valueToAdd = arr[i] + j * segmentStep;
        inBetweenValues.push(valueToAdd);
      }
    }

    inBetweenValues.push(arr[arr.length - 1]); // Include the last value

    return inBetweenValues;
  };

  const widthAB = useAnimatedStyle(() => {
    const inputRange = textXCoordinates.map((val) => val.x);
    const outputRange = textXCoordinates.map((val) => val.width + 12);
    function generateInBetweenValuesWithOriginal(arr, desiredLength) {
      if (arr.length >= desiredLength) {
        return arr.slice(0, desiredLength);
      }

      const inBetweenValues: number[] = [];
      const numInBetween = desiredLength - arr.length + 1;

      for (let i = 0; i < arr.length - 1; i++) {
        inBetweenValues.push(arr[i]);
        const segmentStep = (arr[i + 1] - arr[i]) / numInBetween;
        for (let j = 1; j < numInBetween; j++) {
          const valueToAdd = arr[i] + j * segmentStep;
          inBetweenValues.push(valueToAdd);
        }
      }

      inBetweenValues.push(arr[arr.length - 1]); // Include the last value

      return inBetweenValues;
    }
    const inp = generateInBetweenValuesWithOriginal(inputRange, 10);
    const outp = generateInBetweenValuesWithOriginal(outputRange, 10);

    return {
      width: interpolate(sharedValue.value, inp, outp),
    };
  }, [textXCoordinates]);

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
            if (event.nativeEvent.layout.x !== textXCoordinates[index].x) {
              const temp = textXCoordinates;
              if (index === 0) {
                temp[0] = {
                  x: 0,
                  width: event.nativeEvent.layout.width,
                };
              } else {
                temp[index] = {
                  x: event.nativeEvent.layout.x,
                  width: event.nativeEvent.layout.width,
                };
              }
              setTextXCoordinates([...temp]);
            }
          }}
          onPress={() => {
            const xCoordinates = textXCoordinates.map((val) => val.x);
            const xCoordinateValues = generateInBetweenValuesWithOriginal(
              xCoordinates,
              10
            );
            let xCoordinateValuesForSeq: number[] = [];
            const elementTheSliderToTransit = xCoordinates[index];
            const elementTheSliderCurrAt = xCoordinates[currIndex];
            const indexOfCurrElementInArray = xCoordinateValues.findIndex(
              (val) => val === elementTheSliderCurrAt
            );
            const indexOfTransitElementInArray = xCoordinateValues.findIndex(
              (val) => val === elementTheSliderToTransit
            );

            if (elementTheSliderCurrAt < elementTheSliderToTransit) {
              xCoordinateValuesForSeq = xCoordinateValues.slice(
                indexOfCurrElementInArray,
                indexOfTransitElementInArray + 1
              );
            } else {
              xCoordinateValuesForSeq = xCoordinateValues
                .slice(
                  indexOfTransitElementInArray,
                  indexOfCurrElementInArray + 1
                )
                .reverse();
            }

            const timingAnimations = xCoordinateValuesForSeq?.map(
              (value, corrIndex) => {
                if (corrIndex === xCoordinateValuesForSeq.length - 1) {
                  return withSpring(value, null, (finished) => {
                    if (finished) {
                      runOnJS(sideEffects)(index);
                    }
                  });
                } else {
                  return withTiming(value, {
                    easing: Easing.bezier(0.12, 0, 0.39, 0),
                    duration: 10,
                  });
                }
              }
            );

            sharedValue.value = withSequence(...timingAnimations);
            setcurrIndex(index);
          }}
        >
          <Text
            style={[{ color: slideTextColor }, globalStyles.poppinSemiBold14]}
          >
            {val}
          </Text>
        </Pressable>
      ))}
      <PanGestureHandler onGestureEvent={animatedGestureHandler}>
        <Animated.View
          style={[
            animatedStyle.swipe,
            widthAB,
            {
              paddingHorizontal: 5,

              height: height,
              backgroundColor: sliderBackgroundColor,
            },
            styles.slider,
            globalStyles.borderR42,
          ]}
        >
          <Animated.Text
            entering={FadeIn}
            exiting={FadeOut}
            style={[
              {
                color: sliderTextColor,
              },
              globalStyles.pT5,
              globalStyles.alignSelfCenter,
              globalStyles.poppinSemiBold14,
            ]}
          >
            {inBetween ? '' : texts[currIndex]}
          </Animated.Text>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({
  slider: { position: 'absolute', left: 0 },
});

interface SliderTextProps {
  text: string;
  sliderTextColor: string;
}

export const SliderText: React.FC<SliderTextProps> = ({
  text,
  sliderTextColor,
}) => {
  return (
    <Animated.Text
      entering={SlideInLeft.easing(Easing.linear).duration(100)}
      exiting={SlideOutRight.easing(Easing.linear).duration(100)}
      style={[
        {
          color: sliderTextColor,
        },
        globalStyles.pT5,
        globalStyles.alignSelfCenter,
        globalStyles.poppinSemiBold14,
      ]}
    >
      {text}
    </Animated.Text>
  );
};
