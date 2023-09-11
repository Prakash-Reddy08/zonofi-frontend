import {
  Dimensions,
  LayoutAnimation,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  withSpring,
  useAnimatedStyle,
  FadeIn,
  Easing,
  FadeOut,
} from 'react-native-reanimated';
import React from 'react';
import { getSliderSelectedWidth } from '../common';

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
  const [text, setText] = React.useState(texts[0]);
  const setThText = () => {
    setText(texts[2]);
  };
  const animatedGestureHandler = useAnimatedGestureHandler({
    onActive: (ev) => {
      sharedValue.value = ev.translationX;
    },
    onEnd: (ev) => {
      console.log('TRUE');
      runOnJS(setThText);
      for (let i = 0; i < texts.length; i++) {
        if (
          ev.translationX >
            measurements.width -
              (measurements.width / measurements.sections) * i &&
          ev.translationX <
            measurements.width -
              (measurements.width / measurements.sections) * (i + 1)
        ) {
          const selected_width = measurements.selectedWidth;
          sharedValue.value = withSpring(selected_width);
        }
      }
    },
  });

  const animatedStyle = {
    //@ts-ignore
    swipe: useAnimatedStyle(() => {
      return {
        transform: [{ translateX: sharedValue.value }],
      };
    }),
  };

  React.useEffect(() => {
    setText(texts[selectedTab]);
  }, [selectedTab]);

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
          key={Math.random() * index}
          onPress={() => {
            setText(texts[index]);
            const selected_width = measurements.selectedWidth * index;
            sharedValue.value = withSpring(selected_width);
            runOnJS(sideEffects)(index);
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
            {
              width: measurements.buttonWidth,
              height: height,
              backgroundColor: sliderBackgroundColor,
            },
            styles.slider,
            globalStyles.borderR42,
          ]}
        >
          <SliderText sliderTextColor={sliderTextColor} text={text} />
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
      entering={FadeIn.easing(Easing.linear).duration(200)}
      exiting={FadeOut.easing(Easing.linear).duration(200)}
      style={[
        {
          color: sliderTextColor,
          paddingTop: 5,
        },

        globalStyles.alignSelfCenter,
        globalStyles.poppinSemiBold14,
      ]}
    >
      {text}
    </Animated.Text>
  );
};
