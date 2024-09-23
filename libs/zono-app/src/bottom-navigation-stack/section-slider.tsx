import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  withSpring,
  useAnimatedStyle,
} from 'react-native-reanimated';
import React from 'react';
import { Text } from '../common';

interface SectionSliderProps {
  sideEffects: (arg: any) => void;
  firstSideEffectArgument?: any;
  secondSideEffectArgument?: any;
  sharedValue: SharedValue<number>;
  height?: number;
  safeMargins?: number;
  firstSectionText: string;
  secondSectionText: string;
  slideTextColor?: string;
  sliderTextColor?: string;
  sliderBackgroundColor?: string;
  slideBackgroundColor?: string;
}

export const SectionSlider: React.FC<SectionSliderProps> = ({
  sideEffects,
  sharedValue,
  height = 45,
  safeMargins = 16,
  firstSectionText,
  secondSectionText,
  firstSideEffectArgument = 0,
  secondSideEffectArgument = 1,
  slideTextColor = colors['lightTheme'].grey,
  sliderTextColor = colors['lightTheme'].textPrimary,
  sliderBackgroundColor = colors['lightTheme'].secondary,
  slideBackgroundColor = colors['lightTheme'].brightGrayOpacity70,
}) => {
  const WIDTH = Dimensions.get('screen').width - safeMargins;
  const BUTTON_WIDTH = WIDTH / 2;
  const [textDimensions, setTextDimensions] = React.useState({
    textA: { height: 0, width: 0 },
    textB: { height: 0, width: 0 },
  });
  const animatedGestureHandler = useAnimatedGestureHandler({
    onActive: (ev) => {
      sharedValue.value = ev.translationX;
    },
    onEnd: () => {
      if (sharedValue.value < BUTTON_WIDTH / 3) {
        sharedValue.value = withSpring(0);
        runOnJS(sideEffects)(firstSideEffectArgument);
      } else {
        sharedValue.value = withSpring(BUTTON_WIDTH);
        runOnJS(sideEffects)(secondSideEffectArgument);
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
    //@ts-ignore
    text: useAnimatedStyle(() => {
      const opacity = interpolate(sharedValue.value, [0, BUTTON_WIDTH], [1, 0]);
      return {
        opacity,
      };
    }),
    //@ts-ignore
    text2: useAnimatedStyle(() => {
      const opacity = interpolate(sharedValue.value, [0, BUTTON_WIDTH], [0, 1]);
      return {
        opacity,
      };
    }),
  };
  return (
    <View
      style={[
        globalStyles.borderR42,
        globalStyles.flexRowAlCenterJcSpaceAr,
        globalStyles.mT10,
        globalStyles.pT3,
        {
          backgroundColor: slideBackgroundColor,
          height: height,
          width: WIDTH,
        },
      ]}
    >
      <Pressable
        onPress={() => {
          sharedValue.value = withSpring(0);
          runOnJS(sideEffects)(firstSideEffectArgument);
        }}
      >
        <Text
          style={[{ color: slideTextColor }, globalStyles.ttHovesDemiBold14]}
        >
          {firstSectionText}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => {
          sharedValue.value = withSpring(BUTTON_WIDTH);
          runOnJS(sideEffects)(secondSideEffectArgument);
        }}
      >
        <Text
          style={[{ color: slideTextColor }, globalStyles.ttHovesDemiBold14]}
        >
          {secondSectionText}
        </Text>
      </Pressable>
      <PanGestureHandler onGestureEvent={animatedGestureHandler}>
        <Animated.View
          style={[
            animatedStyle.swipe,
            {
              width: BUTTON_WIDTH,
              height: height,
              backgroundColor: sliderBackgroundColor,
            },
            styles.slider,
            globalStyles.borderR42,
          ]}
        >
          <Animated.Text
            onLayout={(x) => {
              setTextDimensions({
                ...textDimensions,
                textA: {
                  height: x.nativeEvent.layout.height,
                  width: x.nativeEvent.layout.width,
                },
              });
            }}
            style={[
              animatedStyle.text,
              {
                color: sliderTextColor,
                position: 'absolute',
                right: BUTTON_WIDTH / 2 - textDimensions.textA.width / 2,
                top: height / 2 - textDimensions.textA.height / 2 + 1,
              },
              globalStyles.ttHovesDemiBold14,
            ]}
          >
            {firstSectionText}
          </Animated.Text>
          <Animated.Text
            onLayout={(x) => {
              setTextDimensions({
                ...textDimensions,
                textB: {
                  height: x.nativeEvent.layout.height,
                  width: x.nativeEvent.layout.width,
                },
              });
            }}
            style={[
              animatedStyle.text2,
              globalStyles.ttHovesDemiBold14,
              {
                color: sliderTextColor,
                position: 'absolute',
                right: BUTTON_WIDTH / 2 - textDimensions.textB.width / 2,
                top: height / 2 - textDimensions.textB.height / 2 + 1,
              },
            ]}
          >
            {secondSectionText}
          </Animated.Text>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({
  slider: { position: 'absolute', left: 0 },
});
